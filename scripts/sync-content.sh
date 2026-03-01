#!/usr/bin/env bash
# Sync content/ to app/public/content/ so the React app serves the latest markdown.
set -e
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
rm -rf "$ROOT/app/public/content"
cp -r "$ROOT/content" "$ROOT/app/public/content"
echo "Synced content/ → app/public/content/"
