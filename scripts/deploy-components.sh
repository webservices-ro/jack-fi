#!/bin/sh
set -eu

project_root=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
cd "$project_root"

if [ -n "$(git status --porcelain)" ]; then
  printf 'The working tree has uncommitted changes. Commit them before deploying.\n' >&2
  exit 1
fi

current_version=$(node -p "require('./jackfi-components/package.json').version")
base_version=${current_version%%-*}
old_ifs=$IFS
IFS=.
set -- $base_version
IFS=$old_ifs

if [ "$#" -ne 3 ]; then
  printf 'Cannot calculate release choices from version %s.\n' "$current_version" >&2
  exit 1
fi

current_major=$1
current_minor=$2
current_patch=$3
patch_version="$current_major.$current_minor.$((current_patch + 1))"
minor_version="$current_major.$((current_minor + 1)).0"
major_version="$((current_major + 1)).0.0"
next_prerelease_version=$(node -e '
  const version = require("./jackfi-components/package.json").version
  const match = version.match(/^(\d+)\.(\d+)\.(\d+)-([a-z])$/)
  if (match && match[4] !== "z") {
    process.stdout.write(`${match[1]}.${match[2]}.${match[3]}-${String.fromCharCode(match[4].charCodeAt(0) + 1)}`)
  } else {
    const [major, minor, patch] = version.split("-")[0].split(".").map(Number)
    process.stdout.write(`${major}.${minor}.${patch + 1}-a`)
  }
')

printf 'Select the exact components release version:\n'
release_choice=$(node scripts/select-release.mjs \
  "$patch_version (patch)" \
  "$minor_version (minor)" \
  "$major_version (major)" \
  "$next_prerelease_version (next prerelease)" \
  "Enter another exact release version")

case "$release_choice" in
  1) version_bump=$patch_version ;;
  2) version_bump=$minor_version ;;
  3) version_bump=$major_version ;;
  4) version_bump=$next_prerelease_version ;;
  5)
    printf 'Exact release version: '
    IFS= read -r version_bump
    ;;
  *)
    printf 'Invalid choice: %s. Choose a number from 1 to 5.\n' "$release_choice" >&2
    exit 1
    ;;
esac

release_tag="components-v$version_bump"
printf 'Next tag to deploy: %s\n' "$release_tag"

if git rev-parse --verify --quiet "refs/tags/$release_tag" >/dev/null; then
  printf 'Tag %s already exists.\n' "$release_tag" >&2
  exit 1
fi

npm --prefix jackfi-components version "$version_bump" --no-git-tag-version
COMPONENTS_RELEASE_VERSION=$version_bump node --input-type=module <<'NODE'
import { readFileSync, writeFileSync } from 'node:fs'

const version = process.env.COMPONENTS_RELEASE_VERSION
const updates = [
  ['wordpress-plugin/jackfi-components/jackfi-components.php', /^ \* Version: .+$/m, ` * Version: ${version}`],
  ['wordpress-plugin/jackfi-components/readme.txt', /^Stable tag: .+$/m, `Stable tag: ${version}`],
]

for (const [path, pattern, replacement] of updates) {
  const content = readFileSync(path, 'utf8')
  if (!pattern.test(content)) {
    throw new Error(`Could not find the version field in ${path}`)
  }
  writeFileSync(path, content.replace(pattern, replacement))
}
NODE

git add \
  jackfi-components/package.json \
  wordpress-plugin/jackfi-components/jackfi-components.php \
  wordpress-plugin/jackfi-components/readme.txt
git commit -m "Release Jack-fi Components $release_tag"
git tag "$release_tag"
git push origin "$(git branch --show-current)" "$release_tag"
