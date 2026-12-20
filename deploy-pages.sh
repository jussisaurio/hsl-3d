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
npm run test:contracts
HSL_PAGES_PARENT="$parent" npm run perf:gate
test "$tested" = "$(git rev-parse HEAD)"
test -z "$(git status --porcelain)"
npm run test:mobile
test "$tested" = "$(git rev-parse HEAD)"
test -z "$(git status --porcelain)"
touch dist-pages/.nojekyll
scratch=$(mktemp -d)
trap 'rm -f "$scratch/index"; rmdir "$scratch"' EXIT
export GIT_INDEX_FILE="$scratch/index"
git read-tree --empty
git --work-tree="$PWD/dist-pages" add -f -A -- .
git ls-files --error-unmatch index.html sw.js .nojekyll
tree=$(git write-tree)
# Keep the deployed control fixed through the entire suite.
remote=$(git ls-remote origin refs/heads/main refs/heads/gh-pages)
test "$parent" = "$(printf '%s\n' "$remote" | awk '$2=="refs/heads/gh-pages"{print $1}')"
test "$tested" = "$(printf '%s\n' "$remote" | awk '$2=="refs/heads/main"{print $1}')"
commit=$(git commit-tree "$tree" ${parent:+-p "$parent"} -m "Deploy $(git rev-parse --short HEAD)")
git push origin "$commit:refs/heads/gh-pages"
