#!/usr/bin/env bash
# Derlenmiş oyundaki betiği çıkarıp tanımsız değişken ve çift tanım hatalarını arar.
# Kullanım: muhur/tools/lint.sh [oyun.html]   (varsayılan: muhur/index.html)
set -euo pipefail
cd "$(dirname "$0")/.."
GAME="${1:-index.html}"
OUT=tools/out; mkdir -p "$OUT"
python3 -c "import re,sys;s=open(sys.argv[1],encoding='utf-8').read();m=re.findall(r'<script>(.*?)</script>',s,re.S);open(sys.argv[2],'w',encoding='utf-8').write(max(m,key=len))" "$GAME" "$OUT/oyun.js"
if [ -x ../tools/node_modules/.bin/eslint ]; then ESL=../tools/node_modules/.bin/eslint; else ESL="npx --yes eslint@8"; fi
$ESL --no-eslintrc --env browser,es2022 --parser-options=ecmaVersion:latest --rule 'no-undef:error' --rule 'no-redeclare:error' --rule 'no-dupe-keys:error' --rule 'no-unreachable:error' "$OUT/oyun.js" && echo "LINT temiz"
