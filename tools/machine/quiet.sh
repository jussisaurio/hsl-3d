#!/bin/bash
# quiet.sh <dir> <command> [command]: measure on a quiet machine. First come, first served.
# Renders (slot.sh), builds and tests (work.sh) wait meanwhile. The forum shows whose
# turn it is. CREW_NAME=<you> gives your name. Up to four runs follow each other
# without a break (quiet.pass), for ten minutes at most, then others get a minute, or three
# while pictures wait.
# At most two commands of five minutes. DEPLOY=1 is for releases.
# Exit code 75: the machine did not get quiet, nothing was measured. 76: somebody worked past
# the queue meanwhile, the times do not count. Queue again in both cases.
S=${CREW_ROOT:-$(cd "$(dirname "$0")" && pwd)}; unset RELEASE QUIET_RUN; . "${S:?}/turn.sh"; cd "$1" || exit 1
export CREW_NAME=${CREW_NAME:-$(basename "$1")}; me=$CREW_NAME; shift
[ $# -le 2 ] || [ -n "$DEPLOY" ] || { echo "At most two commands in one turn, you gave $#. Queue the rest again."; exit 64; }
sound "$*"
Q=$S/quiet.queue; L=$lane; mkdir -p $Q $S/busy $S/quiet.new
n=${PLACE:-$(python3 -c 'import time;print(time.time_ns())')}; [ -n "$DEPLOY" ] && n=1 # a release goes first
ticket=$Q/$n.$$; echo "$me" > $ticket
known=$S/quiet.new/$$; touch $known # this process understands quiet.pass
trap 'rm -f "${ticket:?}" "${known:?}"' EXIT
living() { local f; for f in $(ls $Q | sort -n); do if alive ${f##*.}; then echo $f; else rm -f "${Q:?}/${f:?}"; fi; done; }
tell() { CREW_NAME=machine node $S/r5/tools/crew.js status "$1" >/dev/null 2>&1; }
others() { local f; for f in $(living); do [ "$f" != "$(basename $ticket)" ] && cat $Q/$f; done | paste -sd, - | sed 's/,/, /g'; }
free_lock() { rm -f "${L:?}/pid"; rmdir "${L:?}" 2>/dev/null; }
echo "in the queue behind: $(others)"
while :; do # lint: ok
  [ -e $ticket ] || echo "$me" > $ticket
  first=$(living); if [ "${first%%$'\n'*}" = "$(basename $ticket)" ] && mkdir $L 2>/dev/null; then echo $$ > $L/pid
    age=$(( $(date +%s) - $(stat -f %m $S/quiet.done 2>/dev/null || echo 0) ))
    gap=60; [ -n "$(ps -axo command | grep "slot.sh render" | grep -v "grep\|held\.")" ] && gap=180; [ -n "$DEPLOY" ] && gap=0
    [ -f $S/quiet.pass ] && break
    [ $age -gt $gap ] && [ ! -f $S/quiet.want ] && { echo 0 > $S/quiet.streak; date +%s > $S/quiet.since; break; }
    free_lock
  else p=$(cat $L/pid 2>/dev/null); [ -n "$p" ] && ! alive $p && { free_lock; rm -f "${S:?}/quiet.want" "${S:?}/quiet.soon"; }; fi
  sleep 3
done
finish() { rm -f "${S:?}/strangers.$$" "${ticket:?}" "${known:?}" "${S:?}/quiet.soon"; k=$(( $(cat $S/quiet.streak 2>/dev/null || echo 0) + 1 )); echo $k > $S/quiet.streak
  next=$(living | head -1); [ $k -lt 4 ] && [ $(( $(date +%s) - $(cat $S/quiet.since 2>/dev/null || echo 0) )) -lt 600 ] && [ -n "$next" ] && [ -e $S/quiet.new/${next##*.} ] && touch $S/quiet.pass
  touch $S/quiet.done; [ -e $S/quiet.pass ] || rm -f "${S:?}/quiet.want"; w=$(others); tell "The machine is free.${w:+ Next: $w}"; free_lock; }
trap finish EXIT; trap 'exit 143' TERM INT HUP
rm -f "${S:?}/quiet.pass"
# Others go on until a long job is through, and no second long one starts meanwhile.
if [ ! -e $S/quiet.want ]; then
  echo $$ > $S/quiet.soon; t=$(date +%s)
  while [ -n "$(busy | xargs awk '$1+0 > 300' /dev/null 2>/dev/null)" ] && [ $(( $(date +%s)-t )) -lt 1830 ]; do sleep 2; done
fi
rm -f "${S:?}/quiet.done"; for i in 1 2 3 4; do rm -f "${S:?}/held.$i"; done
touch $S/quiet.want; rm -f "${S:?}/quiet.soon"; export RELEASE=1 QUIET_RUN=1 # lint: ok
for i in 1 2 3 4; do $S/swarm/bin/slot.sh render 4 bash -c "touch $S/held.$i; n=0; while kill -0 $$ 2>/dev/null && [ ! -f $S/quiet.done ] && [ \$n -lt 1800 ]; do sleep 1; n=\$((n+1)); done" & done
# A short job ends within five minutes by its own limit, so this is enough for all of them.
t=$(date +%s); calm=
while [ $(( $(date +%s)-t )) -lt ${DRAIN:-330} ]; do
  [ -n "$NO_SILENCE" ] && calm=1 && break
  [ $(ls $S/held.* 2>/dev/null | wc -l) -ge 4 ] && [ -z "$(busy)" ] && calm=1 && break; sleep 2
done
# Programs that did not go through the queue show in the processor. One browser that
# measures leaves 60 to 65 % of it idle, so less than 60 before the start is too much.
idle() { top -l 2 -s 2 -n 0 2>/dev/null | awk '/CPU usage/{i=int($7)} END{print (i=="") ? 100 : i}'; }
if [ -n "$calm" ] && [ -z "$NO_SILENCE$DEPLOY" ]; then
  calm=; for k in 1 2 3 4 5 6; do rest=$(idle); [ "$rest" -ge ${IDLE:-60} ] && calm=1 && break; sleep 3; done
fi
if [ -z "$calm" ] && [ -z "$DEPLOY" ]; then
  still=$(busy | xargs cat /dev/null 2>/dev/null | cut -d' ' -f2- | cut -c1-90 | paste -sd';' -)
  [ -n "$still" ] || still="programs outside the queue: $(ps -axro %cpu,command | sed -n '2,4p' | cut -c1-90 | paste -sd';' -)"
  echo "NOT QUIET, nothing was measured. In the way: $still. Queue again."; tell "NOT QUIET: $me measured nothing. In the way: $still"
  note quiet $(( $(date +%s)-began )) 0 75 "NOT QUIET: $still"; exit 75
fi
w=$(others); tell "Quiet, please: $me is measuring.${w:+ Waiting: $w}"
echo "quiet after $(( $(date +%s)-t )) s, processor ${rest:-?} % idle"; bad=0
# Somebody who starts a test or a script without work.sh spoils the times without knowing it.
# Looks every five seconds for programs that work and stand under none of the three scripts.
strangers() { ps -axo pid=,ppid=,%cpu=,command= | awk -v top=$$ -v most=${STRANGER:-50} '
  { up[$1]=$2; cpu[$1]=$3; c=$0; sub(/^ *[0-9]+ +[0-9]+ +[0-9.]+ +/,"",c); cmd[$1]=c }
  END { for (p in up) if (cpu[p] >= most && cmd[p] ~ /node|python|ms-playwright|vite|esbuild/) {
    q=p; for (n=0; q>1 && n<60; n++) { if (q==top || cmd[q] ~ /(work|slot)\.sh /) break; q=up[q] }
    if (q<=1) print substr(cmd[p],1,110) } }' | head -3; }
seen=$S/strangers.$$; : > $seen
watch() { while alive $$ && [ -e $seen ]; do strangers >> $seen; sleep ${LOOK:-5}; done; } # lint: ok
[ -n "$NO_SILENCE$DEPLOY" ] || watch &
for c in "$@"; do t=$(date +%s); echo "=== $c"; limited quiet $([ -n "$DEPLOY" ] && echo 1800 || echo 300) bash -c "$c" || bad=1; trap 'exit 143' TERM INT HUP; echo "=== $(( $(date +%s)-t )) s"; done
if [ $(wc -l < $seen) -ge 2 ]; then
  what=$(sort $seen | uniq -c | sort -rn | head -3 | sed 's/^ *//' | paste -sd';' -)
  echo "DISTURBED, do not use these times. Outside the queue ran: $what. Queue again."; tell "DISTURBED: the times of $me do not count. Outside the queue ran: $what"
  note quiet $(( t-began )) 0 76 "DISTURBED: $what"; bad=76
fi
rm -f "${seen:?}"
exit $bad
