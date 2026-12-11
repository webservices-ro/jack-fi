#!/bin/sh
set -eu

project_root=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
source_dir="$project_root/sommerce_legacy"
output_dir="$project_root/release"
staging_dir=$(mktemp -d)

cleanup() {
  rm -rf "$staging_dir"
}
trap cleanup EXIT INT TERM

if [ ! -f "$source_dir/style.css" ] || [ ! -f "$source_dir/functions.php" ]; then
  printf 'Theme entry files were not found in %s.\n' "$source_dir" >&2
  exit 1
fi

mkdir -p "$output_dir"
cp -R "$source_dir" "$staging_dir/sommerce"

# The child theme must be installed separately, not nested in the parent ZIP.
mv "$staging_dir/sommerce/sommerce-child" "$staging_dir/sommerce-child"

rm -f "$output_dir/sommerce.zip" "$output_dir/sommerce-child.zip"
(
  cd "$staging_dir"
  zip -qr "$output_dir/sommerce.zip" sommerce
  zip -qr "$output_dir/sommerce-child.zip" sommerce-child
)

printf 'Created %s\n' "$output_dir/sommerce.zip"
printf 'Created %s\n' "$output_dir/sommerce-child.zip"
