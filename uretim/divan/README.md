# Yeni Dîvân: sayım

Steam'deki Türkçe oyun incelemelerinden İngilizce ve yeni kökenli `-la-/-le-` fiillerini sayar.

| Dosya | İş |
|---|---|
| `haftalik.py` | Son çalışmadan bu yana gelen incelemeleri sayar, `sayim.json`u günceller. `--deneme 7` hiçbir şeyi değiştirmeden son 7 güne bakar. |
| `tamsayim.py` | 20 oyunun bütün geçmişini sayar. |
| `sayim.json` | Sonuç: söz, kişi sayısı, en eski tanık günü, oyun, karar durumu. |

Kurallar:
- İnceleme metni, kullanıcı adı ve kullanıcı numarası hiçbir dosyaya yazılmaz.
- Tarih, incelemenin yazıldığı değil **son düzenlendiği** gündür. İncelemeler sonradan değişebilir.
- Aynı kişi, aynı sözü ne kadar yazarsa yazsın bir kez sayılır. Haftalık eklemelerde kişiler haftalar arasında tekrar edebilir.
- Aday, bağlamı okunmadan madde olmaz. (*Sotelemek* ilk sayımda yemek tarifinden gelmişti.)

Gerekenler: `pip install requests zeyrek`
