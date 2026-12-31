#!/bin/sh
# The kit without its tests and scripts. Usage: sh scripts/kit_zip.sh OUT.zip [COMMIT]
set -eu
git archive --format=zip --prefix=web-design-kit/ -o "$1" "${2:-HEAD}" \
  .claude-plugin commands hooks skills .github/banner.webp LICENSE README.md CHANGELOG.md
