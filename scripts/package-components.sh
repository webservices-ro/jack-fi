#!/bin/sh
set -eu

project_root=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
cd "$project_root"

plugin_slug="jackfi-components"
plugin_dir="$project_root/wordpress-plugin/$plugin_slug"
output_dir="$project_root/release"
staging_dir=$(mktemp -d)
version=$(node -p "require('./jackfi-components/package.json').version")
archive_name="$plugin_slug-$version.zip"

cleanup() {
  rm -rf "$staging_dir"
}
trap cleanup EXIT INT TERM

if [ ! -f "$plugin_dir/$plugin_slug.php" ]; then
  printf 'Plugin entry file not found: %s\n' "$plugin_dir/$plugin_slug.php" >&2
  exit 1
fi

php_version=$(sed -n 's/^ \* Version: //p' "$plugin_dir/$plugin_slug.php")
readme_version=$(sed -n 's/^Stable tag: //p' "$plugin_dir/readme.txt")
if [ "$php_version" != "$version" ] || [ "$readme_version" != "$version" ]; then
  printf 'Component versions do not match: package=%s php=%s readme=%s\n' "$version" "$php_version" "$readme_version" >&2
  exit 1
fi

mkdir -p "$output_dir"
cp -R "$plugin_dir" "$staging_dir/$plugin_slug"
(
  cd "$staging_dir"
  zip -qr "$output_dir/$archive_name" "$plugin_slug"
)

printf 'Created %s\n' "$output_dir/$archive_name"
