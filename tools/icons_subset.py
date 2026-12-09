"""Oyunda kullanılan simgelerden icons_subset.json üretir.
Kullanım: python3 tools/icons_subset.py /yol/icons.json
(icons.json: npm'deki @iconify-json/game-icons paketinin içindeki dosya)"""
import json, re, sys, os
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = sys.argv[1] if len(sys.argv) > 1 else os.environ.get('ICONS_JSON') or os.path.join(root, 'icons.json')
d = json.load(open(src, encoding='utf-8'))
order = re.search(r"\[('data\.js'.*?)\]", open(os.path.join(root, 'build.py'), encoding='utf-8').read()).group(1)
files = [x.strip("' ") for x in order.split(',')]
js = '\n'.join(open(os.path.join(root, 'src', f), encoding='utf-8').read() for f in files)
names = sorted(set(re.findall(r"[a-z]+(?:-[a-z]+)*", js)) & set(d['icons']))
out = {k: v for k, v in d.items() if k != 'icons'}
out['icons'] = {n: d['icons'][n] for n in names}
json.dump(out, open(os.path.join(root, 'icons_subset.json'), 'w', encoding='utf-8'), separators=(',', ':'))
print(f'{len(names)} simge yazıldı')
