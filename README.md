# 🇩🇪 Almanca A1: Türkçe Açıklamalı Almanca Öğrenme Sitesi

Almanca öğrenmek isteyen Türkçe konuşanlar için **A1 seviyesinde**, ücretsiz ve sade bir web sitesi.
Kurulum gerektirmez: sadece HTML, CSS ve JavaScript.

## ✨ Özellikler

- **Günün Kelimesi:** Ana sayfada her gün farklı bir kelime, Türkçe anlamı ve örnek cümlesi
- **Fiiller:** Düzenli, düzensiz ve modal fiiller; kişi zamirlerine göre çekim tabloları, Perfekt hâlleri, çekim alıştırması
- **Ayrılabilir Fiiller:** Cümle yapısı şemaları, ön ekler, ayrılmayan ön eklerle karşılaştırma, alıştırma
- **Der · Die · Das:** Artikel kuralları ve istisnalar, çoğul, Nominativ/Akkusativ tablosu, artikel oyunu, temalara ayrılmış kelime listesi
- **🔊 Sesli telaffuz:** Tarayıcının kendi Almanca sesiyle
- Arama ve filtreleme, mobil uyumlu tasarım
- Renk sistemi: <b>der</b> mavi · <b>die</b> kırmızı · <b>das</b> yeşil

## 📁 Klasör yapısı

```
├── index.html                 Ana sayfa (Günün Kelimesi)
├── fiiller.html               Fiiller sayfası
├── ayrilabilir-fiiller.html   Ayrılabilir fiiller sayfası
├── der-die-das.html           Artikeller sayfası
├── css/
│   └── style.css              Tüm sitenin tasarımı
├── js/
│   ├── ortak.js               Ortak fonksiyonlar (sesli okuma, fiil kartı)
│   ├── ana-sayfa.js
│   ├── fiiller.js
│   ├── ayrilabilir-fiiller.js
│   └── der-die-das.js
└── veri/                      ⬅️ İÇERİK BURADA, güncellemek için sadece bu dosyaları düzenle
    ├── gunun-kelimeleri.js
    ├── fiiller.js
    ├── ayrilabilir-fiiller.js
    └── isimler.js
```

## ✏️ İçerik nasıl güncellenir?

Bütün içerik `veri/` klasöründedir. Her dosyanın başında alanların ne anlama geldiği yazar.
Yeni bir şey eklemek için listedeki bir bloğu kopyala, yapıştır ve düzenle. Sayfalar otomatik güncellenir.

**Günün kelimesi eklemek** (`veri/gunun-kelimeleri.js`):
```js
{ artikel: "der", de: "Hund", tr: "köpek", ornekDe: "Der Hund spielt.", ornekTr: "Köpek oynuyor." },
```

**Fiil eklemek** (`veri/fiiller.js`):
```js
{
  mastar: "sprechen", anlam: "konuşmak", tur: "duzensiz",
  cekim: ["spreche", "sprichst", "spricht", "sprechen", "sprecht", "sprechen"], degisen: [1, 2],
  perfekt: "hat gesprochen",
  not: "e → i",
  ornekDe: "Sprichst du Deutsch?", ornekTr: "Almanca konuşuyor musun?"
},
```
`tur`: `"duzenli"`, `"duzensiz"`, `"modal"` veya `"ozel"` olabilir.
`degisen`: gövdesi değişen kişilerin sırası (0 = ich, 1 = du, 2 = er/sie/es, 3 = wir, 4 = ihr, 5 = sie/Sie).

**İsim eklemek** (`veri/isimler.js`):
```js
{ a: "die", k: "Katze", c: "die Katzen", t: "kedi", tema: "aile" },
```

> ⚠️ Her bloğun sonundaki virgülü unutma ve metinlerde çift tırnak `"` kullan.
> Bir şey bozulursa tarayıcıda F12 → Console bölümündeki hata mesajı hangi satırda sorun olduğunu gösterir.

## 🚀 Bilgisayarında açmak

`index.html` dosyasına çift tıklaman yeterli.

## 🌐 GitHub Pages ile yayınlamak

1. GitHub'da yeni bir repository oluştur (ör. `almanca-a1`).
2. Bu klasördeki tüm dosyaları yükle (**Add file → Upload files**).
3. Repository'de **Settings → Pages** bölümüne gir.
4. **Source:** `Deploy from a branch`, **Branch:** `main` ve `/ (root)` seç, **Save**'e bas.
5. 1-2 dakika sonra site şu adreste yayında olur: `https://KULLANICI-ADIN.github.io/almanca-a1/`

## 📄 Lisans

İstediğin lisansı ekleyebilirsin (ör. MIT). GitHub'da **Add file → Create new file → `LICENSE`** yazınca hazır şablonlar çıkar.
