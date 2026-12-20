#!/bin/sh
set -eu

project_root=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
cd "$project_root"

style_file="sommerce_legacy/style.css"
child_style_file="sommerce_legacy/sommerce-child/style.css"
current_version=$(sed -n 's/^Version:[[:space:]]*//p' "$style_file" | tr -d '\r' | head -1)
child_version=$(sed -n 's/^Version:[[:space:]]*//p' "$child_style_file" | tr -d '\r' | head -1)

if [ "$current_version" != "$child_version" ]; then
  printf 'Parent theme version %s does not match child theme version %s.\n' "$current_version" "$child_version" >&2
  exit 1
fi

old_ifs=$IFS
IFS=.
set -- $current_version
IFS=$old_ifs

if [ "$#" -ne 3 ]; then
  printf 'Cannot calculate release choices from theme version %s.\n' "$current_version" >&2
  exit 1
fi

current_major=$1
current_minor=$2
current_patch=$3
patch_version="$current_major.$current_minor.$((current_patch + 1))"
minor_version="$current_major.$((current_minor + 1)).0"
major_version="$((current_major + 1)).0.0"

printf 'Select the exact Sommerce theme release version:\n'
release_choice=$(node scripts/select-release.mjs \
  "theme-v$patch_version (patch)" \
  "theme-v$minor_version (minor)" \
  "theme-v$major_version (major)" \
  "Enter another exact release tag")

case "$release_choice" in
  1) release_version=$patch_version ;;
  2) release_version=$minor_version ;;
  3) release_version=$major_version ;;
  4)
    printf 'Exact theme version (without theme-v): '
    IFS= read -r release_version
    ;;
  *)
    printf 'Invalid choice: %s. Choose a number from 1 to 4.\n' "$release_choice" >&2
    exit 1
    ;;
esac

case "$release_version" in
  [0-9]*.[0-9]*.[0-9]*) ;;
  *)
    printf 'Invalid theme version: %s. Expected x.y.z.\n' "$release_version" >&2
    exit 1
    ;;
esac

release_tag="theme-v$release_version"
printf 'Next theme tag to deploy: %s\n' "$release_tag"

if [ -n "$(git status --porcelain)" ]; then
  printf 'The working tree has uncommitted changes. Commit them before deploying.\n' >&2
  exit 1
fi

if git rev-parse --verify --quiet "refs/tags/$release_tag" >/dev/null; then
  printf 'Tag %s already exists.\n' "$release_tag" >&2
  exit 1
fi

for theme_style_file in "$style_file" "$child_style_file"; do
  sed "s/^Version:[[:space:]]*.*/Version: $release_version/" "$theme_style_file" > "$theme_style_file.tmp"
  mv "$theme_style_file.tmp" "$theme_style_file"
done

git add "$style_file" "$child_style_file"
git commit -m "Release $release_tag"
git tag "$release_tag"
git push origin "$(git branch --show-current)" "$release_tag"
