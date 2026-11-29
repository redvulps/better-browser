#!/usr/bin/env bash
# Regenerate the extension icons from assets/*.svg. Requires ImageMagick with librsvg.
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p extension/icons
render() { magick -background none -density 400 "$1" -resize "$2x$2" -gravity center -extent "${3:-$2}x${3:-$2}" -strip "PNG32:$4"; }
render assets/logo-16.svg 16 16 extension/icons/16.png
render assets/logo.svg 32 32 extension/icons/32.png
render assets/logo.svg 48 48 extension/icons/48.png
# Chrome Web Store guidance: 96x96 artwork centered on a transparent 128x128 canvas.
render assets/logo.svg 96 128 extension/icons/128.png
