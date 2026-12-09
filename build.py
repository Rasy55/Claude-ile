import json,re,sys,os
S='src/'
r=lambda f:open(S+f,encoding='utf-8').read()
_full=os.environ.get('ICONS_JSON') or os.path.join(os.path.dirname(os.path.abspath(__file__)),'icons.json')
d=json.load(open(_full if os.path.exists(_full) else os.path.join(os.path.dirname(os.path.abspath(__file__)),'icons_subset.json')))['icons']
js='\n'.join(r(f) for f in ['data.js','core.js','realm.js','intrigue.js','turn.js','battle.js','econ.js','art.js','worldart.js','sahne.js','ui.js','ui_intr.js','king.js','goals.js','tut.js','polish.js','content.js','war.js','denge.js','olaylar.js'])
names=sorted(set(re.findall(r"[a-z]+(?:-[a-z]+)*",js))&set(d))
js=js.replace('/*ICONS*/{}',json.dumps({n:d[n]['body'] for n in names},separators=(',',':')))
html=f'''<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Kervan ve Kılıç</title>
<meta name="claude:search" content="Orta çağ şehir yönetimi, ticaret, diplomasi ve krallık savaşları oyunu">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Alegreya+SC:wght@500;700&family=Alegreya+Sans:wght@400;500;700&display=swap" rel="stylesheet">
<style>
{r('style.css')}
{r('bcss.css')}
</style>
</head>
<body>
{r('body.html')}
{r('bhtml.html')}
<script>
{js}
</script>
</body>
</html>
'''
open(sys.argv[1] if len(sys.argv)>1 else 'index.html','w',encoding='utf-8').write(html)
print(len(html),len(names))
