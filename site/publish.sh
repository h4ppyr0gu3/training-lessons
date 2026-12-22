#!/bin/sh
# Build the site and publish it on the gh-pages branch, without touching your working files.
set -eu
cd "$(dirname "$0")"
node build.mjs
root=$(git rev-parse --show-toplevel)
export GIT_INDEX_FILE="$root/.git/pages-index"
rm -f "$GIT_INDEX_FILE"
git --git-dir="$root/.git" --work-tree=_site add -A -f .
tree=$(git --git-dir="$root/.git" write-tree)
commit=$(git --git-dir="$root/.git" commit-tree "$tree" -m "Publish course website

Co-Authored-By: Claude Code <noreply@anthropic.com>")
rm -f "$GIT_INDEX_FILE"
# one fresh commit each time, so old videos do not pile up
git --git-dir="$root/.git" push -f origin "$commit:refs/heads/gh-pages"
