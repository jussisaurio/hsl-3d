#!/bin/sh
# Optional Apple Silicon diagnostic. Keep private macOS APIs outside the app.
set -eu
dir=$(mktemp -d)
echo "GPU trace in $dir"
clang -Wall -Wextra -framework CoreFoundation -lIOReport gpu-sample.c -o "$dir/meter"
"$dir/meter" > "$dir/gpu.csv" &
meter=$!
trap 'kill "$meter" 2>/dev/null || true' EXIT
sleep 1
if ! kill -0 "$meter" 2>/dev/null || ! grep -q '^fromMs,' "$dir/gpu.csv"; then
  echo "GPU Energy and GPUPH counters unavailable on this host" >&2
  exit 1
fi
if [ "${1:-}" = "--compare" ]; then
  profile=${2:-desktop}
  shift
  if [ "$#" -gt 0 ]; then shift; fi
  HSL_GPU_TRACE_DIR="$dir" node tools/release-profile.js "$profile" --compare --energy "$@"
elif [ "${1:-}" = "--idle" ]; then
  shift
  HSL_GPU_TRACE_DIR="$dir" node tools/idle-compare.js "$@"
elif [ "${1:-}" = "--rides" ]; then
  shift
  HSL_GPU_TRACE_DIR="$dir" node tools/ride-profile.js "$@"
  node gpu-residency.js "$dir/gpu.csv" "$dir/rides.jsonl" --rides
elif [ "${1:-}" = "--sustained" ]; then
  shift
  HSL_GPU_TRACE_DIR="$dir" node tools/energy-profile.js "$@"
  node gpu-residency.js "$dir/gpu.csv" "$dir/frames.csv"
else
  node tools/trackpad-profile.js --stress --deep --monitor --load residency "$@"
  cp /tmp/trackpad-residency.json "$dir/replay.json"
  cp /tmp/trackpad-load.csv "$dir/load.csv"
  node gpu-residency.js "$dir/gpu.csv" "$dir/replay.json" "$dir/load.csv"
fi
kill -0 "$meter"
