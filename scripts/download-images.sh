#!/usr/bin/env bash
# Download every Digimon World 3 screenshot referenced in the scraped source
# pages and convert it to WebP so the whole wiki stays self-contained.
set -u

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SRC="$ROOT/scraped"
DEST="$ROOT/public/images/dw3"
TMP="/private/var/folders/tx/kzncfmmd62xfqrftr2797s6m0000gn/T/dw3-images"
mkdir -p "$DEST" "$TMP"

# Build the unique list of in-game image paths from the raw pages.
grep -ohE 'https://(i\.)?stratswiki\.com/[/]*images/digimon-world-3/[^) ]+\.(jpg|jpeg|png|webp)' "$SRC"/*.md \
  | sed -E 's#https://i\.stratswiki\.com/##; s#https://stratswiki\.com//?##' \
  | sort -u > "$TMP/list.txt"

fetch_one() {
  rel="$1"
  [ -z "$rel" ] && return 0
  sub="${rel#images/digimon-world-3/}"
  out="$DEST/${sub%.*}.webp"
  [ -s "$out" ] && return 0
  src="$TMP/$rel"
  mkdir -p "$(dirname "$src")" "$(dirname "$out")"
  if curl -fsSL --max-time 90 --retry 2 "https://i.stratswiki.com/$rel" -o "$src"; then
    if command -v cwebp >/dev/null 2>&1; then
      cwebp -quiet -q 78 -resize 1280 0 "$src" -o "$out" 2>/dev/null || cp "$src" "$out"
    else
      cp "$src" "$out"
    fi
  else
    echo "FAILED: $rel" >&2
  fi
}
export -f fetch_one
export DEST TMP

xargs -P 12 -I {} bash -c 'fetch_one "$@"' _ {} < "$TMP/list.txt"

echo "Total: $(find "$DEST" -name '*.webp' | wc -l | tr -d ' ') files, $(du -sh "$DEST" | cut -f1)"
