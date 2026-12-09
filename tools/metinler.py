#!/usr/bin/env python3
"""Kaynaktaki oyuncuya görünen Türkçe metinleri listeler.
Kullanım: python3 tools/metinler.py [--say] [dosya ...]
  --say  yalnız dosya başına metin ve kelime sayısını yazar (çeviri iş yükü için)
Varsayılan: src/*.js ve src/*.html. Çıktı: dosya:satır<TAB>metin"""
import re, sys, glob, os
args=[a for a in sys.argv[1:] if not a.startswith('--')]; say='--say' in sys.argv
kok=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
files=args or sorted(glob.glob(os.path.join(kok,'src','*.js'))+glob.glob(os.path.join(kok,'src','*.html')))
TR=re.compile(r'[çğıöşüÇĞİÖŞÜâ]|\b(ve|bir|ile|için|tur|altın)\b')
LIT=re.compile(r"`((?:[^`\\]|\\.)*)`|'((?:[^'\\\n]|\\.)*)'|\"((?:[^\"\\\n]|\\.)*)\"")
TAG=re.compile(r'<[^>]+>|\$\{[^}]*\}')
top=0
for f in files:
    n=w=0
    for i,line in enumerate(open(f,encoding='utf8'),1):
        src=[line] if f.endswith('.html') else [m.group(1) or m.group(2) or m.group(3) or '' for m in LIT.finditer(line)]
        for s in src:
            for parca in TAG.split(s):
                t=parca.strip()
                if len(t)>=3 and ' ' in t and TR.search(t) and not t.startswith(('M','#')) :
                    n+=1;w+=len(t.split())
                    if not say: print(f'{os.path.relpath(f,kok)}:{i}\t{t}')
    top+=w
    if say: print(f'{os.path.relpath(f,kok):22} {n:5} metin {w:6} kelime')
if say: print(f'{"TOPLAM":22} {"":11} {top:6} kelime')
