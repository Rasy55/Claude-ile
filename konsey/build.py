"""Taç ve Gölge: src/ altındaki dosyaları tek bir index.html'e birleştirir.
Kullanım: python3 build.py [çıktı.html]
Simgeler: icons_subset.json (yalnız kullanılanlar). Yeni bir simge adı eklediysen tam icons.json gerekir
(npm: @iconify-json/game-icons); yolunu ICONS_JSON ile ver, alt küme yeniden yazılır."""
import json, os, re, sys
K = os.path.dirname(os.path.abspath(__file__))
S = os.path.join(K, 'src')
r = lambda f: open(os.path.join(S, f), encoding='utf-8').read()
JS = ['veri.js', 'cekirdek.js', 'konsey.js', 'savas.js', 'krallik.js', 'eylem.js', 'olay.js', 'portre.js', 'sahne.js', 'harita.js', 'salon.js', 'arayuz.js', 'hikaye.js','dunya.js','olaylar2.js','kral.js','liyakat.js','ekip.js','blok.js','oy.js','tempo.js','kart.js','giris.js','his.js','bulut.js']
js = '\n'.join(r(f) for f in JS)
alt = os.path.join(K, 'icons_subset.json')
tam = os.environ.get('ICONS_JSON')
kaynak = json.load(open(tam if tam else alt, encoding='utf-8'))
d = kaynak['icons']
aday = set(re.findall(r"[a-z]+(?:-[a-z]+)*", js))
names = sorted(aday & set(d))
if tam:
    json.dump({'prefix': 'game-icons', 'icons': {n: d[n] for n in names}, 'width': 512, 'height': 512},
              open(alt, 'w', encoding='utf-8'), separators=(',', ':'))
# kodda ic('...') ile istenip bulunmayan simgeleri bildir
istenen = set(re.findall(r"""(?:ic\(|i:|ICONS\[|ICONS\.)\s*['"]?([a-z]+(?:-[a-z]+)+)""", js))
eksik = sorted(n for n in istenen if n not in d)
if eksik:
    print('EKSİK SİMGE:', ', '.join(eksik))
js = js.replace('/*ICONS*/{}', json.dumps({n: d[n]['body'] for n in names}, separators=(',', ':')))
html = f'''<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Taç ve Gölge</title>
<meta name="claude:search" content="Orta çağ krallık konseyi, entrika, oylama, veraset ve savaş oyunu">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Cormorant+SC:wght@600;700&family=Alegreya+Sans:wght@400;500;700&display=swap" rel="stylesheet">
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
open(sys.argv[1] if len(sys.argv) > 1 else os.path.join(K, 'index.html'), 'w', encoding='utf-8').write(html)
print(len(html), 'bayt,', len(names), 'simge')
