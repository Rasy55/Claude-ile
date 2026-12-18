"""Beş Mühür: src/ altındaki dosyaları tek bir index.html'e birleştirir.
Kullanım: python3 build.py [çıktı.html]
Simgeler: icons_subset.json (yalnız kullanılanlar). Yeni bir simge adı eklediysen tam icons.json gerekir
(npm: @iconify-json/game-icons); yolunu ICONS_JSON ile ver, alt küme yeniden yazılır."""
import json, os, re, sys
K = os.path.dirname(os.path.abspath(__file__))
S = os.path.join(K, 'src')
r = lambda f: open(os.path.join(S, f), encoding='utf-8').read()
# Sıra önemli değil (fonksiyon bildirimleri yukarı taşınır) ama sabitler açılışta hazır olmalı:
# piksel → çekirdek → veri → sınıflar → sistemler → arayüz → giriş
JS = ['piksel.js', 'cekirdek.js', 'veri.js', 'siniflar.js', 'savas.js', 'oyuncu.js', 'yz.js', 'boss.js',
      'harita.js', 'gorev.js', 'cizim.js', 'arayuz.js', 'ses.js', 'giris.js', 'efekt.js', 'mobil.js', 'normal.js', 'hd2d.js']
js = '\n'.join(r(f) for f in JS)
alt = os.path.join(K, 'icons_subset.json')
tam = os.environ.get('ICONS_JSON')
kaynak = json.load(open(tam if tam else alt, encoding='utf-8'))
d = kaynak['icons']
aday = set(re.findall(r"""['"]([a-z0-9]+(?:-[a-z0-9]+)*)['"]""", js))
names = sorted(aday & set(d))
if tam:
    json.dump({'prefix': 'game-icons', 'icons': {n: d[n] for n in names}, 'width': 512, 'height': 512},
              open(alt, 'w', encoding='utf-8'), separators=(',', ':'))
# ikon olarak istenip bulunmayanları bildir
istenen = set(re.findall(r"""(?:ikon:\s*|ic\()['"]([a-z0-9]+(?:-[a-z0-9]+)+)['"]""", js))
istenen |= set(re.findall(r"""\[\s*'[^']+',\s*'[^']+',\s*'([a-z0-9]+(?:-[a-z0-9]+)+)'\s*\]""", js))
eksik = sorted(n for n in istenen if n not in d)
if eksik:
    print('EKSİK SİMGE:', ', '.join(eksik))
js = js.replace('/*ICONS*/{}', json.dumps({n: d[n]['body'] for n in names}, separators=(',', ':')))
html = f'''<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1">
<title>Beş Mühür</title>
<meta name="claude:search" content="Üstten bakışlı piksel sanat fantastik rol yapma oyunu: sınıflar, görevler, zindanlar ve boss savaşları">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700&family=Alegreya+Sans:wght@400;500;700;800&display=swap" rel="stylesheet">
<style>
{r('style.css')}
</style>
</head>
<body>
{r('body.html')}
<script>
{js}
</script>
</body>
</html>
'''
cikti = sys.argv[1] if len(sys.argv) > 1 else os.path.join(K, 'index.html')
open(cikti, 'w', encoding='utf-8').write(html)
print(len(html), 'bayt,', len(names), 'simge')
