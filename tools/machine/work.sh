#!/bin/bash
# work.sh <command...>: builds and test runs. Waits while somebody measures, and a measurement
# waits until it is finished. Each command has a limit (turn.sh), LIMIT=<seconds> changes it.
S=${CREW_ROOT:-$(cd "$(dirname "$0")" && pwd)}; . "${S:?}/turn.sh"; mkdir -p $S/busy
free=$(df -g $S 2>/dev/null | awk 'NR==2{print $4}')
[ "${free:-9}" -ge 6 ] || { echo "Only $free GB free on this computer. Remove builds and copies of yours that you no longer need, then try again."; exit 28; }
sound "$*"
# A render waits for its slot by itself. Counted here as well, it and a measurement
# would wait for each other.
case "$1" in *slot.sh) exec "$@";; esac
# Full test runs take turns: alone one needs two minutes, three at once need ten each.
# shards.sh comes back through here. Whoever has the turn already must not wait for it.
case "$*" in *test:offline*|*run-tests.js*|*shards.sh*)
  below $S/swarm/slots/tests-1/pid || below $S/swarm/slots/tests-2/pid || exec $S/swarm/bin/slot.sh tests 2 "$@"
  exec "$@";;
esac
mine=${S:?}/busy/$$
held() { [ -z "$RELEASE" ] && { wanted || { alive "$(cat $S/quiet.soon 2>/dev/null)" && echo "$*" | grep -qE "$long"; }; }; }
while :; do # lint: ok
  while held "$@" || crowded; do sleep 2; done # lint: ok
  echo "$*" > $mine
  held "$@" || break
  rm -f "${mine:?}"
done
trap 'rm -f "${mine:?}"' EXIT
limited work $(limit "$*") "$@"
