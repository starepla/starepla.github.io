"""Sayfalardaki yerel betik ve stil adreslerine içerik özetini ekler: sozcuk.js?v=1a2b3c4d
Yayından önce depo kökünde çalıştırın: python3 uretim/surum.py"""
import hashlib, pathlib, re
KOK = pathlib.Path(__file__).resolve().parent.parent
def isle(dosya, desen):
    m = dosya.read_text(encoding='utf-8')
    def ekle(e):
        h = (dosya.parent / e[2]).resolve()
        if not h.is_file(): return e[0]
        return f"{e[1]}{e[2]}?v={hashlib.sha1(h.read_bytes()).hexdigest()[:8]}{e[4]}"
    y = re.sub(desen, ekle, m)
    if y != m: dosya.write_text(y, encoding='utf-8'); print('güncellendi', dosya.relative_to(KOK))
isle(KOK/'ortak/site.css', r'(@import\s+(?:url\()?["\']?)([\w./-]+\.css)(\?v=\w+)?(["\')])')
for p in [KOK/'index.html', *KOK.glob('*/index.html')]:
    isle(p, r'((?:src|href)=")(?!https?:)([\w./-]+\.(?:js|css))(\?v=\w+)?(")')
