// =========================================================
// İSİMLER (der / die / das) — A1 seviyesi
// ---------------------------------------------------------
//   a  : Artikel → "der" | "die" | "das"
//   k  : Kelime (büyük harfle, Almancada isimler büyük yazılır)
//   c  : Çoğul hâli (çoğulu yoksa "–")
//   t  : Türkçe anlamı
//   tema : Aşağıdaki TEMALAR listesindeki anahtarlardan biri
// Yeni tema eklemek için TEMALAR'a bir satır eklemeniz yeterli.
// =========================================================

const TEMALAR = {
  aile: "👨‍👩‍👧 Aile ve İnsanlar",
  ev: "🏠 Ev",
  yemek: "🍎 Yiyecek ve İçecek",
  okul: "📚 Okul ve İş",
  sehir: "🚌 Şehir ve Ulaşım",
  vucut: "🖐️ Vücut",
  zaman: "🕒 Zaman",
  giyim: "👕 Giyim"
};

const ISIMLER = [
  // Aile ve İnsanlar
  { a: "der", k: "Vater", c: "die Väter", t: "baba", tema: "aile" },
  { a: "die", k: "Mutter", c: "die Mütter", t: "anne", tema: "aile" },
  { a: "der", k: "Bruder", c: "die Brüder", t: "erkek kardeş", tema: "aile" },
  { a: "die", k: "Schwester", c: "die Schwestern", t: "kız kardeş", tema: "aile" },
  { a: "das", k: "Kind", c: "die Kinder", t: "çocuk", tema: "aile" },
  { a: "der", k: "Sohn", c: "die Söhne", t: "oğul", tema: "aile" },
  { a: "die", k: "Tochter", c: "die Töchter", t: "kız evlat", tema: "aile" },
  { a: "der", k: "Mann", c: "die Männer", t: "adam; koca", tema: "aile" },
  { a: "die", k: "Frau", c: "die Frauen", t: "kadın; eş", tema: "aile" },
  { a: "das", k: "Mädchen", c: "die Mädchen", t: "kız çocuk", tema: "aile" },
  { a: "der", k: "Junge", c: "die Jungen", t: "erkek çocuk", tema: "aile" },
  { a: "das", k: "Baby", c: "die Babys", t: "bebek", tema: "aile" },
  { a: "der", k: "Freund", c: "die Freunde", t: "arkadaş (erkek)", tema: "aile" },
  { a: "die", k: "Freundin", c: "die Freundinnen", t: "arkadaş (kadın)", tema: "aile" },
  { a: "die", k: "Oma", c: "die Omas", t: "büyükanne", tema: "aile" },
  { a: "der", k: "Opa", c: "die Opas", t: "büyükbaba", tema: "aile" },
  { a: "die", k: "Familie", c: "die Familien", t: "aile", tema: "aile" },
  { a: "der", k: "Name", c: "die Namen", t: "isim", tema: "aile" },

  // Ev
  { a: "das", k: "Haus", c: "die Häuser", t: "ev", tema: "ev" },
  { a: "die", k: "Wohnung", c: "die Wohnungen", t: "daire", tema: "ev" },
  { a: "das", k: "Zimmer", c: "die Zimmer", t: "oda", tema: "ev" },
  { a: "die", k: "Küche", c: "die Küchen", t: "mutfak", tema: "ev" },
  { a: "das", k: "Bad", c: "die Bäder", t: "banyo", tema: "ev" },
  { a: "der", k: "Tisch", c: "die Tische", t: "masa", tema: "ev" },
  { a: "der", k: "Stuhl", c: "die Stühle", t: "sandalye", tema: "ev" },
  { a: "das", k: "Bett", c: "die Betten", t: "yatak", tema: "ev" },
  { a: "die", k: "Lampe", c: "die Lampen", t: "lamba", tema: "ev" },
  { a: "das", k: "Fenster", c: "die Fenster", t: "pencere", tema: "ev" },
  { a: "die", k: "Tür", c: "die Türen", t: "kapı", tema: "ev" },
  { a: "der", k: "Schrank", c: "die Schränke", t: "dolap", tema: "ev" },
  { a: "das", k: "Sofa", c: "die Sofas", t: "kanepe", tema: "ev" },
  { a: "der", k: "Kühlschrank", c: "die Kühlschränke", t: "buzdolabı", tema: "ev" },
  { a: "der", k: "Schlüssel", c: "die Schlüssel", t: "anahtar", tema: "ev" },
  { a: "der", k: "Garten", c: "die Gärten", t: "bahçe", tema: "ev" },

  // Yiyecek ve İçecek
  { a: "das", k: "Brot", c: "die Brote", t: "ekmek", tema: "yemek" },
  { a: "das", k: "Brötchen", c: "die Brötchen", t: "küçük ekmek", tema: "yemek" },
  { a: "der", k: "Apfel", c: "die Äpfel", t: "elma", tema: "yemek" },
  { a: "die", k: "Banane", c: "die Bananen", t: "muz", tema: "yemek" },
  { a: "die", k: "Tomate", c: "die Tomaten", t: "domates", tema: "yemek" },
  { a: "die", k: "Kartoffel", c: "die Kartoffeln", t: "patates", tema: "yemek" },
  { a: "das", k: "Ei", c: "die Eier", t: "yumurta", tema: "yemek" },
  { a: "der", k: "Käse", c: "die Käse", t: "peynir", tema: "yemek" },
  { a: "die", k: "Butter", c: "–", t: "tereyağı", tema: "yemek" },
  { a: "das", k: "Fleisch", c: "–", t: "et", tema: "yemek" },
  { a: "der", k: "Fisch", c: "die Fische", t: "balık", tema: "yemek" },
  { a: "der", k: "Reis", c: "–", t: "pirinç", tema: "yemek" },
  { a: "die", k: "Suppe", c: "die Suppen", t: "çorba", tema: "yemek" },
  { a: "der", k: "Kuchen", c: "die Kuchen", t: "kek, pasta", tema: "yemek" },
  { a: "das", k: "Wasser", c: "–", t: "su", tema: "yemek" },
  { a: "die", k: "Milch", c: "–", t: "süt", tema: "yemek" },
  { a: "der", k: "Kaffee", c: "die Kaffees", t: "kahve", tema: "yemek" },
  { a: "der", k: "Tee", c: "die Tees", t: "çay", tema: "yemek" },
  { a: "der", k: "Saft", c: "die Säfte", t: "meyve suyu", tema: "yemek" },
  { a: "das", k: "Frühstück", c: "die Frühstücke", t: "kahvaltı", tema: "yemek" },
  { a: "das", k: "Essen", c: "–", t: "yemek", tema: "yemek" },

  // Okul ve İş
  { a: "die", k: "Schule", c: "die Schulen", t: "okul", tema: "okul" },
  { a: "der", k: "Lehrer", c: "die Lehrer", t: "öğretmen (erkek)", tema: "okul" },
  { a: "die", k: "Lehrerin", c: "die Lehrerinnen", t: "öğretmen (kadın)", tema: "okul" },
  { a: "der", k: "Schüler", c: "die Schüler", t: "öğrenci (erkek)", tema: "okul" },
  { a: "das", k: "Buch", c: "die Bücher", t: "kitap", tema: "okul" },
  { a: "das", k: "Heft", c: "die Hefte", t: "defter", tema: "okul" },
  { a: "der", k: "Stift", c: "die Stifte", t: "kalem", tema: "okul" },
  { a: "die", k: "Tafel", c: "die Tafeln", t: "yazı tahtası", tema: "okul" },
  { a: "die", k: "Frage", c: "die Fragen", t: "soru", tema: "okul" },
  { a: "die", k: "Antwort", c: "die Antworten", t: "cevap", tema: "okul" },
  { a: "die", k: "Sprache", c: "die Sprachen", t: "dil", tema: "okul" },
  { a: "die", k: "Arbeit", c: "die Arbeiten", t: "iş", tema: "okul" },
  { a: "das", k: "Büro", c: "die Büros", t: "ofis", tema: "okul" },
  { a: "der", k: "Computer", c: "die Computer", t: "bilgisayar", tema: "okul" },
  { a: "das", k: "Handy", c: "die Handys", t: "cep telefonu", tema: "okul" },
  { a: "der", k: "Arzt", c: "die Ärzte", t: "doktor (erkek)", tema: "okul" },
  { a: "die", k: "Zeitung", c: "die Zeitungen", t: "gazete", tema: "okul" },

  // Şehir ve Ulaşım
  { a: "die", k: "Stadt", c: "die Städte", t: "şehir", tema: "sehir" },
  { a: "die", k: "Straße", c: "die Straßen", t: "cadde, sokak", tema: "sehir" },
  { a: "der", k: "Bahnhof", c: "die Bahnhöfe", t: "tren istasyonu", tema: "sehir" },
  { a: "der", k: "Bus", c: "die Busse", t: "otobüs", tema: "sehir" },
  { a: "der", k: "Zug", c: "die Züge", t: "tren", tema: "sehir" },
  { a: "das", k: "Auto", c: "die Autos", t: "araba", tema: "sehir" },
  { a: "das", k: "Fahrrad", c: "die Fahrräder", t: "bisiklet", tema: "sehir" },
  { a: "das", k: "Flugzeug", c: "die Flugzeuge", t: "uçak", tema: "sehir" },
  { a: "die", k: "Bank", c: "die Banken", t: "banka", tema: "sehir" },
  { a: "der", k: "Supermarkt", c: "die Supermärkte", t: "süpermarket", tema: "sehir" },
  { a: "das", k: "Kino", c: "die Kinos", t: "sinema", tema: "sehir" },
  { a: "das", k: "Restaurant", c: "die Restaurants", t: "restoran", tema: "sehir" },
  { a: "das", k: "Hotel", c: "die Hotels", t: "otel", tema: "sehir" },
  { a: "die", k: "Apotheke", c: "die Apotheken", t: "eczane", tema: "sehir" },
  { a: "das", k: "Krankenhaus", c: "die Krankenhäuser", t: "hastane", tema: "sehir" },
  { a: "der", k: "Park", c: "die Parks", t: "park", tema: "sehir" },
  { a: "das", k: "Museum", c: "die Museen", t: "müze", tema: "sehir" },

  // Vücut
  { a: "der", k: "Kopf", c: "die Köpfe", t: "baş, kafa", tema: "vucut" },
  { a: "das", k: "Auge", c: "die Augen", t: "göz", tema: "vucut" },
  { a: "das", k: "Ohr", c: "die Ohren", t: "kulak", tema: "vucut" },
  { a: "die", k: "Nase", c: "die Nasen", t: "burun", tema: "vucut" },
  { a: "der", k: "Mund", c: "die Münder", t: "ağız", tema: "vucut" },
  { a: "die", k: "Hand", c: "die Hände", t: "el", tema: "vucut" },
  { a: "der", k: "Arm", c: "die Arme", t: "kol", tema: "vucut" },
  { a: "das", k: "Bein", c: "die Beine", t: "bacak", tema: "vucut" },
  { a: "der", k: "Fuß", c: "die Füße", t: "ayak", tema: "vucut" },
  { a: "der", k: "Bauch", c: "die Bäuche", t: "karın", tema: "vucut" },
  { a: "der", k: "Zahn", c: "die Zähne", t: "diş", tema: "vucut" },
  { a: "das", k: "Haar", c: "die Haare", t: "saç", tema: "vucut" },

  // Zaman
  { a: "der", k: "Tag", c: "die Tage", t: "gün", tema: "zaman" },
  { a: "die", k: "Woche", c: "die Wochen", t: "hafta", tema: "zaman" },
  { a: "der", k: "Monat", c: "die Monate", t: "ay", tema: "zaman" },
  { a: "das", k: "Jahr", c: "die Jahre", t: "yıl", tema: "zaman" },
  { a: "die", k: "Stunde", c: "die Stunden", t: "saat (süre)", tema: "zaman" },
  { a: "die", k: "Minute", c: "die Minuten", t: "dakika", tema: "zaman" },
  { a: "die", k: "Uhr", c: "die Uhren", t: "saat (alet)", tema: "zaman" },
  { a: "der", k: "Morgen", c: "die Morgen", t: "sabah", tema: "zaman" },
  { a: "der", k: "Abend", c: "die Abende", t: "akşam", tema: "zaman" },
  { a: "die", k: "Nacht", c: "die Nächte", t: "gece", tema: "zaman" },
  { a: "der", k: "Montag", c: "die Montage", t: "pazartesi", tema: "zaman" },
  { a: "der", k: "Sommer", c: "die Sommer", t: "yaz", tema: "zaman" },
  { a: "der", k: "Winter", c: "die Winter", t: "kış", tema: "zaman" },
  { a: "das", k: "Wochenende", c: "die Wochenenden", t: "hafta sonu", tema: "zaman" },
  { a: "der", k: "Geburtstag", c: "die Geburtstage", t: "doğum günü", tema: "zaman" },

  // Giyim
  { a: "die", k: "Hose", c: "die Hosen", t: "pantolon", tema: "giyim" },
  { a: "das", k: "Hemd", c: "die Hemden", t: "gömlek", tema: "giyim" },
  { a: "das", k: "Kleid", c: "die Kleider", t: "elbise", tema: "giyim" },
  { a: "der", k: "Rock", c: "die Röcke", t: "etek", tema: "giyim" },
  { a: "die", k: "Jacke", c: "die Jacken", t: "ceket", tema: "giyim" },
  { a: "der", k: "Mantel", c: "die Mäntel", t: "palto", tema: "giyim" },
  { a: "der", k: "Schuh", c: "die Schuhe", t: "ayakkabı", tema: "giyim" },
  { a: "die", k: "Tasche", c: "die Taschen", t: "çanta", tema: "giyim" },
  { a: "der", k: "Pullover", c: "die Pullover", t: "kazak", tema: "giyim" },
  { a: "das", k: "T-Shirt", c: "die T-Shirts", t: "tişört", tema: "giyim" },
  { a: "die", k: "Mütze", c: "die Mützen", t: "bere", tema: "giyim" }
];
