#!/bin/bash
cd "$(dirname "${BASH_SOURCE[0]}")"
[ -f out/index.html ] || { npm install && npm run build; }
open http://localhost:3000
npx --yes serve out -l 3000
