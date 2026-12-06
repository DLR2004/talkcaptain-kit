#!/bin/sh
# Turns a TalkCaptain document (HTML) into an A4 PDF with Google Chrome or Chromium, nothing else.
#
#   sh design-system/documents/pdf.sh <in.html> <out.pdf>
#
# - Satoshi loads from the Fontshare API, so the machine must be online. Chrome embeds the font in
#   the PDF; the font files themselves never enter this repo.
# - Chrome gets a few seconds of page time to fetch the font and the brand files before it prints.
#   Set TC_PDF_WAIT (milliseconds, default 8000) to give it longer on a slow connection.
# - Set CHROME to the browser's path if it isn't in a usual place.
# - If pdffonts (poppler) is installed, the script checks that no fallback font was embedded.
set -eu

if [ $# -lt 2 ]; then
  echo "usage: sh pdf.sh <in.html> <out.pdf>" >&2
  exit 1
fi
in="$1"
out="$2"
[ -f "$in" ] || { echo "pdf.sh: $in not found" >&2; exit 1; }

# Find Chrome: $CHROME first, then the usual macOS and Linux places
chrome="${CHROME:-}"
if [ -z "$chrome" ]; then
  for c in \
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
    "/Applications/Chromium.app/Contents/MacOS/Chromium" \
    "$(command -v google-chrome 2>/dev/null || true)" \
    "$(command -v google-chrome-stable 2>/dev/null || true)" \
    "$(command -v chromium 2>/dev/null || true)" \
    "$(command -v chromium-browser 2>/dev/null || true)"; do
    if [ -n "$c" ] && [ -x "$c" ]; then chrome="$c"; break; fi
  done
fi
[ -n "$chrome" ] && [ -x "$chrome" ] || { echo "pdf.sh: Google Chrome or Chromium not found (set CHROME)" >&2; exit 1; }

in_abs="$(cd "$(dirname "$in")" && pwd)/$(basename "$in")"
mkdir -p "$(dirname "$out")"
out_abs="$(cd "$(dirname "$out")" && pwd)/$(basename "$out")"

# A throwaway profile, so a Chrome that's already open doesn't get in the way
work="$(mktemp -d "${TMPDIR:-/tmp}/tc-pdf.XXXXXX")"
tmp="$work/out.pdf"
cleanup() { rm -rf "$work"; }
trap cleanup EXIT

"$chrome" --headless=new --disable-gpu --no-first-run --no-default-browser-check \
  --user-data-dir="$work/profile" --no-pdf-header-footer \
  --virtual-time-budget="${TC_PDF_WAIT:-8000}" \
  --print-to-pdf="$tmp" "file://$in_abs" >/dev/null 2>&1 &
pid=$!

# Some Chrome versions stay open after printing. Wait for a finished PDF (it ends with %%EOF),
# then close Chrome. Give up after 90 seconds.
n=0
while [ "$n" -lt 180 ]; do
  if [ -s "$tmp" ] && tail -c 64 "$tmp" | grep -q '%%EOF'; then break; fi
  kill -0 "$pid" 2>/dev/null || break
  sleep 0.5
  n=$((n + 1))
done
sleep 0.5
kill "$pid" 2>/dev/null || true
wait "$pid" 2>/dev/null || true

if [ ! -s "$tmp" ]; then
  echo "pdf.sh: Chrome didn't write a PDF for $in" >&2
  exit 1
fi
mv "$tmp" "$out_abs"

# Check the font: a fallback font in the PDF means Satoshi didn't load (offline, or blocked)
if command -v pdffonts >/dev/null 2>&1; then
  if pdffonts "$out_abs" | tail -n +3 | grep -Eiq 'SFNS|SFPro|SF-Pro|Helvetica|Arial|Times|DejaVu|Liberation|Noto|Roboto|Ubuntu|Cantarell|Inter'; then
    echo "pdf.sh: WARNING: a fallback font is embedded, so Satoshi didn't load. Check you're online, then run again (or set TC_PDF_WAIT=15000)." >&2
  fi
fi

pages=""
if command -v pdfinfo >/dev/null 2>&1; then
  pages=" ($(pdfinfo "$out_abs" | awk '/^Pages:/ {print $2}') pages)"
fi
echo "$out_abs$pages"
