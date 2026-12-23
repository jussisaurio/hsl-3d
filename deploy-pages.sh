#!/bin/sh
# Check and publish the pushed main branch. A failure leaves the site as is.
set -eu
test "$(git branch --show-current)" = main || { echo "Deploy from main"; exit 1; }
git fetch -q origin main gh-pages
test -z "$(git status --porcelain)" || { echo "Commit or stash changes first"; exit 1; }
tested=$(git rev-parse HEAD)
test "$tested" = "$(git rev-parse origin/main)" || { echo "Push main first"; exit 1; }
parent=$(git rev-parse origin/gh-pages)
npm run --silent check:release
test "$tested" = "$(git rev-parse HEAD)" && test -z "$(git status --porcelain)" || { echo "The source changed during the checks"; exit 1; }
tree=$(node tools/pages-release.js --build "$parent")
node tools/pages-upgrade-check.js "$parent" "$tree"
commit=$(git commit-tree "$tree" -p "$parent" -m "Deploy $(git rev-parse --short HEAD)")
# Git refuses this push if someone else published in the meantime. Commits
# that reached main during the checks go out with the next release.
git push origin "$commit:refs/heads/gh-pages"
node tools/pages-live.js "$commit"
