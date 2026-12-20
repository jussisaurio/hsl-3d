#!/bin/sh
set -eu
test "$(git branch --show-current)" = main
git fetch origin main
test "$(git rev-parse HEAD)" = "$(git rev-parse origin/main)"
test -z "$(git status --porcelain)"
# Run against the pushed revision. A failed gate leaves gh-pages untouched.
tested=$(git rev-parse HEAD)
parent=
if git ls-remote --exit-code origin refs/heads/gh-pages >/dev/null; then
  git fetch origin gh-pages
  parent=$(git rev-parse origin/gh-pages)
fi
# Includes the fast development contracts and all other offline Node tests.
npm run test:offline
HSL_PAGES_PARENT="$parent" npm run perf:gate
test "$tested" = "$(git rev-parse HEAD)"
test -z "$(git status --porcelain)"
npm run test:mobile
test "$tested" = "$(git rev-parse HEAD)"
test -z "$(git status --porcelain)"
tree=$(node tools/pages-release.js --build "$parent")
if test -n "$parent"; then
  node tools/pages-upgrade-check.js "$parent" "$tree"
fi
test "$tested" = "$(git rev-parse HEAD)"
test -z "$(git status --porcelain)"
# Keep the deployed control fixed through the entire suite.
remote=$(git ls-remote origin refs/heads/main refs/heads/gh-pages)
test "$parent" = "$(printf '%s\n' "$remote" | awk '$2=="refs/heads/gh-pages"{print $1}')"
test "$tested" = "$(printf '%s\n' "$remote" | awk '$2=="refs/heads/main"{print $1}')"
commit=$(git commit-tree "$tree" ${parent:+-p "$parent"} -m "Deploy $(git rev-parse --short HEAD)")
git push origin "$commit:refs/heads/gh-pages"
