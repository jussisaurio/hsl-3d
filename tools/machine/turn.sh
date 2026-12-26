# Shared by work.sh, slot.sh and quiet.sh, which set S (the folder with the queue) first.
# Every run has a limit and is ended by its own wrapper. Each run leaves a line in runs.tsv:
# end, tool, name, seconds waited, seconds run, exit code, load, command.
: "${S:?}"; began=$(date +%s); lane=$S/quiet.lock
# What takes minutes. A measurement lets it finish while short jobs go on.
long='make-words|program-tour|test:offline|shards|bake'
alive() { [ -n "$1" ] && kill -0 "$1" 2>/dev/null; }
who() { [ -n "$CREW_NAME" ] && echo "$CREW_NAME" || basename "$(git rev-parse --show-toplevel 2>/dev/null || pwd)"; }
# Is this process below the one named in the file?
below() { local h p=$$; h=$(cat "$1" 2>/dev/null); [ -n "$h" ] || return 1
  while [ -n "$p" ] && [ "$p" -gt 1 ]; do [ "$p" = "$h" ] && return 0; p=$(ps -o ppid= -p $p | tr -d ' '); done; return 1; }
# RELEASE=1 goes past the queue. quiet.sh sets it for its own commands, nobody else may.
if [ -n "$RELEASE" ] && ! below $lane/pid; then
  echo "RELEASE=1 counts only inside quiet.sh. This run waits in the queue like all others." >&2; unset RELEASE QUIET_RUN
fi
# Does somebody want quiet? A holder that died without cleaning up does not count.
wanted() { [ -e $S/quiet.want ] || return 1; alive "$(cat $lane/pid 2>/dev/null)" && return 0
  sleep ${GRACE:-10}; alive "$(cat $lane/pid 2>/dev/null)" && return 0
  rm -f "${S:?}/quiet.want" "${S:?}/quiet.pass"; return 1; }
busy() { local f p; for f in "${S:?}"/busy/*; do [ -e "$f" ] || continue; p=$(basename "$f")
  if alive $p; then echo $f; else rm -f "${S:?}/busy/${p:?}"; fi; done; }
# Seconds a command may run. LIMIT=<seconds> gives another limit, half an hour at most.
limit() { local n; case "$*" in *make-words*|*program-tour*) n=1200;; *test:offline*|*shards*|*bake*) n=900;; *) n=300;; esac
  n=${LIMIT:-$n}; [ "$n" -le 1800 ] || n=1800; echo $n; }
note() { # tool, seconds waited, seconds run, exit code, command
  printf '%s\t%s\t%s\t%s\t%s\t%s\t%s\t%s\n' "$(date +%FT%T)" "$1" "$(who)" "$2" "$3" "$4" "$(sysctl -n vm.loadavg 2>/dev/null | awk '{print $2}')" "$(echo "$5" | tr '\t\n' '  ' | cut -c1-200)" >> $S/runs.tsv; }
# limited <tool> <seconds> <command...>: runs it, ends it and its children at the limit
limited() { local tool=$1 most=$2 t=$(date +%s) code; shift 2
  timeout -k 5 $most "$@" <&0 & child=$!
  trap 'kill -TERM $child 2>/dev/null; wait $child; exit 143' TERM INT HUP
  wait $child; code=$?; trap - TERM INT HUP
  note $tool $((t-began)) $(( $(date +%s)-t )) $code "$*"
  if [ $code = 124 ] || [ $code = 137 ]; then echo "ENDED after $most s, the limit for: $(echo "$*" | cut -c1-120). If it hangs, repair that. If it needs longer: LIMIT=<seconds>, at most 1800." >&2; fi
  return $code; }
