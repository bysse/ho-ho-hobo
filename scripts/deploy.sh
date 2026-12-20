#!/usr/bin/env bash
# Build the game and publish dist/ to the `release` branch that GitHub Pages serves.
#
# Usage: scripts/deploy.sh [--base PATH] [--no-push]
#   --base PATH  Vite base path (env DEPLOY_BASE); default /<repo>/ for a project site
#   --no-push    build and commit the release branch locally, but don't push
#
# The release commit is made with git plumbing (a temporary index), so the
# working tree and the current branch are never touched.
set -euo pipefail

branch=release
remote=origin
base="${DEPLOY_BASE:-}"
push=1

while [ $# -gt 0 ]; do
    case "$1" in
        --base) base="${2:?--base needs a path}"; shift 2 ;;
        --base=*) base="${1#--base=}"; shift ;;
        --no-push) push=0; shift ;;
        -h|--help) sed -n '2,9p' "$0" | sed 's/^# \{0,1\}//'; exit 0 ;;
        *) echo "deploy: unknown argument: $1" >&2; exit 2 ;;
    esac
done

die() { echo "deploy: $*" >&2; exit 1; }

cd "$(git rev-parse --show-toplevel)"

# Owner and repo from the origin URL (raw config value, before any insteadOf rewrite).
url="$(git config --get "remote.$remote.url" || true)"
[ -n "$url" ] || die "no '$remote' remote. Add one first: git remote add $remote git@github.com:<owner>/<repo>.git"
path="$(printf '%s\n' "$url" | sed -E 's#^(https?://|ssh://)?([^@/]+@)?github\.com[:/]##; s#\.git$##; s#/$##')"
[[ "$path" =~ ^[^/]+/[^/]+$ ]] || die "'$remote' is not a GitHub repository URL: $url"
owner="${path%%/*}"
repo="${path##*/}"
owner_lc="$(printf '%s' "$owner" | tr '[:upper:]' '[:lower:]')"

# A user/organisation site (<owner>.github.io) is served from the root.
if [ "$(printf '%s' "$repo" | tr '[:upper:]' '[:lower:]')" = "$owner_lc.github.io" ]; then
    default_base=/
    pages_url="https://$owner_lc.github.io/"
else
    default_base="/$repo/"
    pages_url="https://$owner_lc.github.io/$repo/"
fi
base="${base:-$default_base}"
case "$base" in /*/|/) ;; *) die "--base must start and end with '/': $base" ;; esac

[ -z "$(git status --porcelain)" ] || die "uncommitted changes; commit or stash them first:
$(git status --short)"

src_rev="$(git rev-parse HEAD)"
src_short="$(git rev-parse --short HEAD)"
src_branch="$(git rev-parse --abbrev-ref HEAD)"

echo "deploy: building $src_short with base $base"
npm run build -- --base "$base"
touch dist/.nojekyll

# Continue the existing release history: the remote branch if there is one, else the local one.
parent=""
if git fetch --quiet "$remote" "refs/heads/$branch:refs/remotes/$remote/$branch" 2>/dev/null; then
    parent="$(git rev-parse "refs/remotes/$remote/$branch")"
elif git rev-parse --verify --quiet "refs/heads/$branch" >/dev/null; then
    parent="$(git rev-parse "refs/heads/$branch")"
fi

# Stage dist/ into a throwaway index and write a commit from it.
tmp_index="$(mktemp)"
trap 'rm -f "$tmp_index"' EXIT
rm -f "$tmp_index"
GIT_INDEX_FILE="$tmp_index" git --work-tree=dist add --all --force .
tree="$(GIT_INDEX_FILE="$tmp_index" git write-tree)"

if [ -n "$parent" ] && [ "$(git rev-parse "$parent^{tree}")" = "$tree" ]; then
    echo "deploy: dist/ is unchanged since the last release; nothing to commit"
    commit="$parent"
else
    msg="Release $src_short

Built from $src_rev ($src_branch) with base $base."
    commit="$(git commit-tree "$tree" ${parent:+-p "$parent"} -m "$msg")"
fi
git update-ref "refs/heads/$branch" "$commit"
echo "deploy: $branch is now $(git rev-parse --short "$commit")"

if [ "$push" = 1 ]; then
    git push "$remote" "refs/heads/$branch:refs/heads/$branch"
    echo "deploy: published to $pages_url"
    echo "deploy: (first time? GitHub → Settings → Pages → Deploy from a branch → $branch / root)"
else
    echo "deploy: --no-push given; not pushed. Pages URL would be $pages_url"
fi
