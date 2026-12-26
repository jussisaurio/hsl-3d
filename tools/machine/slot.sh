#!/bin/bash
# slot.sh <pool> <size> <command...>: wait for one of <size> slots, run, release. Pictures
# (pool render) end after 150 s, others after the limit in turn.sh.
S=${CREW_ROOT:-$(cd "$(dirname "$0")/../.." && pwd)}; . "${S:?}/turn.sh"; mkdir -p $S/busy
pool=$1; size=$2; shift 2; sound "$*"; base=$S/swarm/slots; mkdir -p $base; mine=${S:?}/busy/$$
[ "$pool" = tests ] && size=2; [ "$pool" = render ] && [ -z "$RELEASE" ] && size=6
# Pictures that belong to a quiet run must not wait for the slots which that run holds.
hold=; case "$*" in *held.*) hold=1;; esac
[ -n "$QUIET_RUN" ] && [ -z "$hold" ] && exec "$@"
most=$(limit "$*"); [ "$pool" = render ] && most=${LIMIT:-150}
held() { [ -z "$RELEASE" ] && { wanted || { alive "$(cat $S/quiet.soon 2>/dev/null)" && echo "$*" | grep -qE "$long"; }; }; }
leave() { rm -rf "${base:?}/${pool:?}-${i:?}"; rm -f "${mine:?}"; }
while :; do
  if held "$@" || { [ -z "$hold" ] && crowded; }; then sleep 2; continue; fi
  for i in $(seq $size); do d=$base/$pool-$i
    if mkdir $d 2>/dev/null; then
      echo $$ > $d/pid; trap leave EXIT
      if [ -n "$hold" ]; then "$@"; exit; fi
      echo "$pool: $*" > $mine
      # Somebody may have asked for quiet between the look and the mark.
      if held "$@"; then leave; trap - EXIT; break; fi
      limited $pool $most "$@"; exit $?
    fi
    p=$(cat $d/pid 2>/dev/null); [ -n "$p" ] && ! alive $p && rm -rf "${base:?}/${pool:?}-${i:?}"
  done
  sleep 1
done
