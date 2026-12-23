#!/bin/sh
# Publish the previous release again, as a new commit.
set -eu
git fetch -q origin gh-pages
current=$(git rev-parse origin/gh-pages)
previous=$(git rev-parse "${1:-$current^}")
commit=$(git commit-tree "$previous^{tree}" -p "$current" -m "Roll back to $(git log -1 --format=%s "$previous")")
git push origin "$commit:refs/heads/gh-pages"
node tools/pages-live.js "$commit"
