"""kokturk-sozcuk.txt listesinden nasil-okunur/sozcukler.js dosyasını üretir.
Satır düzeni: sözcük|anlam|tür|yazıttaki yeri ; "#237" sonraki sözcüklerin kaynaktaki sayfasıdır."""
import json, pathlib
K = pathlib.Path(__file__).resolve().parent; L = []; sf = 0
for l in (K/'kokturk-sozcuk.txt').read_text(encoding='utf-8').splitlines():
    if not l.strip(): continue
    if l[0] == '#': sf = int(l[1:]); continue
    s, a, t, y = l.split('|'); L.append([s, a, t, y, sf])
(K.parent/'nasil-okunur'/'sozcukler.js').write_text('/* uretim/kokturk-sozcuk.py ile üretilir. Kaynak: T. Tekin, Orhon Türkçesi Grameri, 2003, s. 237-260 */\nconst SOZCUK=' + json.dumps(L, ensure_ascii=False, separators=(',', ':')) + '.map(([s,a,t,y,sf])=>({s,a,t,y,sf}))\n', encoding='utf-8')
print(len(L), 'sözcük')
