#!/usr/bin/env bash
#
# Decides whether the Storybook on GitHub Pages must be republished for the commit checked out.
#
# It diffs HEAD against the commit the live site was built from, which the site publishes in
# build-sha.txt: not just the previous commit (a push can hold several commits, and a skipped or
# failed run must not lose a change). A CDN copy up to a few minutes old can only be an older
# commit: the diff is then wider and republishes, it never misses a change.
#
# Prints `sha=<HEAD>` and `publish=true|false`, appended to $GITHUB_OUTPUT in a workflow, and the
# reason to $GITHUB_STEP_SUMMARY. Needs the full history (checkout with fetch-depth: 0).
#
# Run: .github/workflows/storybook-changes.sh [--force]   (--force: publish whatever changed, e.g. manual run)

set -euo pipefail

SITE_URL="${STORYBOOK_URL:-https://aigouassel.github.io/terramath}"

# What the Storybook build depends on.
WATCHED=(
  packages/ui
  package.json
  pnpm-lock.yaml
  pnpm-workspace.yaml
  .nvmrc
  .github/workflows/storybook.yml
  .github/workflows/storybook-changes.sh
)

force=false
case "${1:-}" in
  --force) force=true ;;
  "") ;;
  *) echo "Usage: $0 [--force]" >&2; exit 2 ;;
esac

sha=$(git rev-parse HEAD)
# The cache-busting query string asks the CDN for a fresh copy (it may still serve an older one).
live=$(curl --fail --silent --show-error "$SITE_URL/build-sha.txt?t=$(date +%s)" || true)

if [[ "$force" == true ]]; then
  reason="forced"; publish=true
elif [[ -z "$live" ]] || ! git cat-file -e "$live^{commit}" 2>/dev/null; then
  reason="live commit unknown"; publish=true
elif git diff --quiet "$live" "$sha" -- "${WATCHED[@]}"; then
  reason="nothing changed since ${live:0:7}"; publish=false
else
  reason="changes since ${live:0:7}"; publish=true
fi

printf 'sha=%s\npublish=%s\n' "$sha" "$publish" | tee -a "${GITHUB_OUTPUT:-/dev/null}"
echo "Publish: $publish ($reason)" | tee -a "${GITHUB_STEP_SUMMARY:-/dev/null}" >&2
