#!/usr/bin/env bash
# Bütün regresyon testlerini çalıştırır; her test "ERRS none" yazmalı.
# Kullanım: tools/run-tests.sh [test-adı ...]   (ör. tools/run-tests.sh savas-kusatma)
set -uo pipefail
cd "$(dirname "$0")"
tests=("$@"); [ ${#tests[@]} -eq 0 ] && tests=(tam-oyun ogretici kral-modu hedefler tarihce-baslangic timar-satin-al senaryo-deniz savas-kusatma savas-telefon denge-ozellikleri performans-telefon kayit-uyumu kayit-guvence olaylar)
fail=0
for t in "${tests[@]}"; do
  out=$(timeout 300 node "tests/$t.js" 2>&1); line=$(echo "$out" | grep -E "^ERRS" | tail -1)
  if [ "$line" = "ERRS none" ]; then echo "GEÇTİ  $t"; else echo "KALDI  $t"; echo "$out" | tail -8 | sed 's/^/    /'; fail=1; fi
done
exit $fail
