#!/bin/sh
# Renders every A4 template in this folder to samples/<name>.pdf, with a PNG of its first page.
#
#   sh design-system/documents/samples.sh            all templates
#   sh design-system/documents/samples.sh proposal   one template
#
# Needs what pdf.sh needs (Chrome, and a connection for Satoshi). The page-one PNG uses pdftoppm
# (poppler) when it's installed, or sips on macOS.
set -eu
here="$(cd "$(dirname "$0")" && pwd)"
mkdir -p "$here/samples"
names="${1:-letter proposal one-pager case-study agent-spec user-guide release-notes}"
for name in $names; do
  sh "$here/pdf.sh" "$here/$name.html" "$here/samples/$name.pdf"
  png="$here/samples/$name.png"
  if command -v pdftoppm >/dev/null 2>&1; then
    pdftoppm -png -r 110 -f 1 -l 1 -singlefile "$here/samples/$name.pdf" "${png%.png}"
  elif command -v sips >/dev/null 2>&1; then
    sips -s format png "$here/samples/$name.pdf" --out "$png" >/dev/null
  else
    echo "samples.sh: no pdftoppm or sips, so no PNG for $name" >&2
  fi
done
ls -l "$here/samples"
