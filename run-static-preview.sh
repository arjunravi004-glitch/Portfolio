#!/usr/bin/env sh
cd "$(dirname "$0")/static-preview"
python3 -m http.server 8080
