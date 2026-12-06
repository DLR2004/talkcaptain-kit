#!/bin/sh
# An HTML design to a PNG at 2x, with Google Chrome or Chromium and nothing else.
#
#   sh tools/still.sh <input.html> <output.png> <width> <height>
#
# - The page is laid out at width x height CSS pixels (the design's own size) and saved at twice
#   that resolution.
# - Satoshi loads from the Fontshare API, so the machine must be online. Chrome gets a few seconds
#   of page time to fetch it; set TC_STILL_WAIT (milliseconds, default 4000) to give it longer.
# - Headless Chrome won't lay a page out narrower than 500 px. For a phone-width still, wrap the
#   page in an <iframe> of the width you need inside a wider page.
# - Set CHROME to the browser's path if it isn't in a usual place.
set -eu

if [ $# -lt 2 ]; then
  echo "usage: sh tools/still.sh <input.html> <output.png> [width] [height]" >&2
  exit 1
fi
in="$1"; out="$2"; w="${3:-1200}"; h="${4:-630}"
[ -f "$in" ] || { echo "still.sh: $in not found" >&2; exit 1; }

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
[ -n "$chrome" ] && [ -x "$chrome" ] || { echo "still.sh: Google Chrome or Chromium not found (set CHROME)" >&2; exit 1; }

in_abs="$(cd "$(dirname "$in")" && pwd)/$(basename "$in")"
mkdir -p "$(dirname "$out")"
out_abs="$(cd "$(dirname "$out")" && pwd)/$(basename "$out")"

# A throwaway profile, so a Chrome that's already open doesn't get in the way
work="$(mktemp -d "${TMPDIR:-/tmp}/tc-still.XXXXXX")"
tmp="$work/out.png"
cleanup() { rm -rf "$work"; }
trap cleanup EXIT

"$chrome" --headless=new --disable-gpu --hide-scrollbars --no-first-run --no-default-browser-check \
  --user-data-dir="$work/profile" --force-device-scale-factor=2 --window-size="$w,$h" \
  --virtual-time-budget="${TC_STILL_WAIT:-4000}" \
  --screenshot="$tmp" "file://$in_abs" >/dev/null 2>&1 &
pid=$!

# Some Chrome versions stay open, or exit with an error code, after writing the screenshot. Wait
# for a complete PNG (it ends with the IEND chunk), then close Chrome. Give up after 60 seconds.
n=0
while [ "$n" -lt 120 ]; do
  if [ -s "$tmp" ] && tail -c 12 "$tmp" | grep -q 'IEND'; then break; fi
  kill -0 "$pid" 2>/dev/null || break
  sleep 0.5
  n=$((n + 1))
done
sleep 0.3
kill "$pid" 2>/dev/null || true
wait "$pid" 2>/dev/null || true

if [ ! -s "$tmp" ] || ! tail -c 12 "$tmp" | grep -q 'IEND'; then
  echo "still.sh: Chrome didn't write a complete PNG for $in" >&2
  exit 1
fi
mv "$tmp" "$out_abs"
echo "$out_abs"
