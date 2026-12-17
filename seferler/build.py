"""Komutanın Yolu: src/ altındaki parçaları tek index.html'de birleştirir.
Kullanım: python3 build.py [çıktı]   (varsayılan index.html)
Sıra önemli: motor ve araçlar önce, sefer dosyaları sonra, arayüz (başlangıç kodu) en son."""
import sys,os,glob
D=os.path.dirname(os.path.abspath(__file__));S=os.path.join(D,'src')
r=lambda f:open(os.path.join(S,f),encoding='utf-8').read()
cekirdek=['01-yardimci.js','02-birlikler.js','03-motor.js','04-plan.js','05-cizim.js','06-cografya.js','07-sinema.js']
# seferlerin sırası seçim ekranındaki sıradır
sefer_sira=['alparslan','fatih','hannibal','iskender','timur','selahaddin','kanuni','cengiz','napolyon']
seferler=[f'seferler/{a}.js' for a in sefer_sira if os.path.exists(os.path.join(S,'seferler',a+'.js'))]
digerleri=sorted(set(os.path.relpath(p,S) for p in glob.glob(os.path.join(S,'seferler','*.js')))-set(seferler))
js='\n'.join(r(f) for f in cekirdek+seferler+digerleri+['08-komuta.js','08-sistemler.js','kitap.js','09-arayuz.js'])
html=f'''<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no">
<title>Komutanın Yolu</title>
<meta name="claude:search" content="Tarihi komutanların seferlerini adım adım yaşatan tarih oyunu: Alparslan, Fatih, Hannibal, İskender ve Timur. Kararlar, ara sahneler ve oynanabilir 2D kuşbakışı savaşlar.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Alegreya+SC:wght@500;700&family=Alegreya+Sans:wght@400;500;700&display=swap" rel="stylesheet">
<style>
{r('stil.css')}</style>
</head>
<body>
{r('govde.html')}<script>
'use strict';
{js}
</script>
</body>
</html>
'''
out=sys.argv[1] if len(sys.argv)>1 else os.path.join(D,'index.html')
open(out,'w',encoding='utf-8').write(html)
print(out,len(html),'bayt;',len(seferler)+len(digerleri),'sefer dosyası')
