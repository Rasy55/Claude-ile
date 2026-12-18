#!/usr/bin/env bash
# Beş Mühür testleri; her test "ERRS none" yazmalı.
# Kullanım: tools/run-tests.sh [--uzun] [test-adı ...]
set -uo pipefail
cd "$(dirname "$0")/.."
uzun=0; [ "${1:-}" = "--uzun" ] && { uzun=1; shift; }
tests=("$@"); [ ${#tests[@]} -eq 0 ] && tests=(duman kayit boss-olum mobil efekt performans gorsel)
fail=0
kos() { local ad="$1"; shift; out=$(timeout 1800 "$@" 2>&1); line=$(echo "$out" | grep -E "^ERRS" | tail -1)
  if [ "$line" = "ERRS none" ] && ! echo "$out" | grep -q "TAKILDI"; then echo "GEÇTİ  $ad"; else echo "KALDI  $ad"; echo "$out" | tail -8 | sed 's/^/    /'; fail=1; fi; }
for t in "${tests[@]}"; do kos "$t" node "tools/tests/$t.js"; done
kos "denge-mob" node tools/denge.js mob hepsi
if [ $uzun = 1 ]; then
  for s in savasci buyucu isik; do kos "tam-oyun-$s" node tools/oyna.js $s 5 a 1234; done
  kos "denge-boss" node tools/denge.js boss hepsi 4
fi
exit $fail
