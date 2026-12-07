#!/usr/bin/env bash
# Release flow for smartness-nuxt-ui:
#   1) Interactive version bump (bumpp, file-only)
#   2) Generate CHANGELOG.md (changelogen)
#   3) git add + commit + tag
#   4) push to main (or, if the org ruleset rejects it, release PR merged via gh),
#      then push the tag  →  triggers .github/workflows/release.yml (Zapier notify)
#
# Usage: pnpm release

set -euo pipefail

ROOT=$(cd "$(dirname "$0")/.." && pwd)
cd "$ROOT"

# --- Pre-flight ---------------------------------------------------------------
if ! git diff-index --quiet HEAD --; then
	echo "ERROR: working tree has uncommitted changes. Commit or stash them first."
	git status --short
	exit 1
fi

BRANCH=$(git rev-parse --abbrev-ref HEAD)
if [ "$BRANCH" != "main" ]; then
	echo "ERROR: must be on 'main' branch (currently on '$BRANCH')."
	exit 1
fi

OLD_VERSION=$(node -p "require('./package.json').version")
echo "Current version: $OLD_VERSION"
echo

# --- 1. Bump version (interactive prompt) -------------------------------------
echo "→ Bumping version..."
pnpm exec bumpp --no-commit --no-tag --no-push package.json

NEW_VERSION=$(node -p "require('./package.json').version")
if [ "$NEW_VERSION" = "$OLD_VERSION" ]; then
	echo "ERROR: version was not changed. Aborting."
	exit 1
fi
echo "✓ Bumped: $OLD_VERSION → $NEW_VERSION"
echo

# --- 2. Generate changelog ----------------------------------------------------
echo "→ Generating CHANGELOG.md..."
# -r names the section after the new version instead of "<previous>...main"
pnpm exec changelogen --noAuthors -r "$NEW_VERSION" --output CHANGELOG.md
echo "✓ CHANGELOG.md updated"
echo

# --- 3. Commit + tag ----------------------------------------------------------
TAG="v$NEW_VERSION"

echo "→ Committing..."
git add package.json CHANGELOG.md
git commit -m "chore: release $TAG"

echo "→ Tagging $TAG..."
git tag -a "$TAG" -m "release $TAG"

# --- 4. Push ------------------------------------------------------------------
# main is protected by an org ruleset that may require a pull request: try the
# direct push first, then fall back to a release PR merged with a merge commit
# (squash/rebase would leave the tag off main and break the next changelog).
# The tag is pushed last, so release.yml runs once main holds the release.
echo "→ Pushing $TAG commit to main..."
if git push origin main; then
	echo "✓ Pushed to main"
else
	echo
	echo "→ Direct push rejected: opening a release pull request..."
	if ! command -v gh >/dev/null 2>&1; then
		echo "ERROR: gh CLI not found. Install it, then push 'release/$TAG' and merge a PR with a merge commit."
		exit 1
	fi
	RELEASE_BRANCH="release/$TAG"
	git push origin "main:refs/heads/$RELEASE_BRANCH"
	gh pr create --base main --head "$RELEASE_BRANCH" \
		--title "chore: release $TAG" \
		--body "Version bump and CHANGELOG for $TAG (opened by \`pnpm release\`)."
	gh pr merge "$RELEASE_BRANCH" --merge --delete-branch
	git pull --ff-only origin main
	echo "✓ Merged $RELEASE_BRANCH into main"
fi

echo "→ Pushing tag $TAG..."
git push origin "$TAG"

echo
echo "✓ Released $TAG"
echo "  Tag pushed → release.yml will trigger Zapier notification."
