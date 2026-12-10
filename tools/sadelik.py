#!/usr/bin/env python3
"""Kod sadeliği raporu (kod-sadelestirme becerisi için).
Kullanım: python3 tools/sadelik.py
1) Sarmalama zincirleri: aynı fonksiyonu {const _f=f;f=function…} ile saran dosyalar (build sırasıyla).
2) Tam yeniden tanım: sonraki bir dosyada eskisini kullanmadan f=function… ile yeniden yazılan fonksiyonlar;
   ilk tanımın gövdesi ölü koddur (bildirimi kalmalı, yoksa atama örtük global olur).
3) Kullanılmayan fonksiyonlar: tanımlandığı yer dışında adı hiç geçmeyen function bildirimleri.
4) Dosya boyutları ve en uzun satırlar."""
import re,os,collections
kok=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
b=open(os.path.join(kok,'build.py'),encoding='utf8').read()
ORDER=re.findall(r"'(\w+\.js)'",b[b.index("for f in ["):])
src={f:open(os.path.join(kok,'src',f),encoding='utf8').read() for f in ORDER}
html=''.join(open(os.path.join(kok,'src',f),encoding='utf8').read() for f in os.listdir(os.path.join(kok,'src')) if f.endswith('.html'))
tum=''.join(src.values())+html
decl={}
for f in ORDER:
    for m in re.finditer(r"^\s*(?:async\s+)?function\s+(\w+)\s*\(",src[f],re.M):decl.setdefault(m.group(1),f)
sar=collections.defaultdict(list);tam=collections.defaultdict(list)
for f in ORDER:
    s=src[f]
    for m in re.finditer(r"const\s+(\w+)\s*=\s*([\w.$']+(?:\([^)]*\))?(?:\.\w+)?)\s*;\s*\2\s*=\s*(?:async\s+)?(?:function|\()",s):sar[m.group(2)].append(f)
    for m in re.finditer(r"^([\w.]+)\s*=\s*(?:async\s+)?function",s,re.M):tam[m.group(1)].append(f)
print('== 1) Sarmalama zincirleri (2+ katman) ==')
for k,v in sorted(sar.items(),key=lambda x:-len(x[1])):
    if len(v)>=2:print(f'  {k}: {len(v)} katman  {" → ".join(v)}')
print(f'  toplam: {len(sar)} fonksiyon, {sum(map(len,sar.values()))} sarmalama')
print('\n== 2) Tam yeniden tanım (ilk gövde ölü) ==')
for k,v in tam.items():
    ilk=decl.get(k,'?');bos=ilk in src and re.search(r"function\s+"+k+r"\s*\([^)]*\)\s*\{\s*\}",src[ilk])
    print(f'  {k}: ilk tanım {ilk}, yeniden: {", ".join(v)}'+('  (gövde boşaltılmış, tamam)' if bos else ''))
print('\n== 3) Adı başka yerde geçmeyen fonksiyonlar ==')
for k,f in sorted(decl.items()):
    if len(re.findall(r"\b"+re.escape(k)+r"\b",tum))<=1:print(f'  {k} ({f})')
print('\n== 4) Dosya boyutları ==')
for f in sorted(ORDER,key=lambda f:-len(src[f])):
    L=src[f].split('\n');print(f'  {f:14} {len(src[f])//1024:4} KB  {len(L):5} satır  en uzun satır {max(map(len,L)):6} karakter')
