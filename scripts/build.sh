#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
rm -rf dist
mkdir -p dist/assets/photos
cp index.html app.js base.css workspace.css dist/
cp assets/urs.svg assets/og-card.png assets/*.woff2 assets/LICENSES.txt dist/assets/
cp assets/photos/*.jpg dist/assets/photos/
cp -R secret dist/
