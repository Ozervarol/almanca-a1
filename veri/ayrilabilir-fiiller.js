// =========================================================
// AYRILABİLİR FİİLLER (trennbare Verben) — A1 seviyesi
// ---------------------------------------------------------
//   onek    : Ayrılan ön ek (auf, an, ein ...)
//   kok     : Fiilin kök kısmı (stehen)
//   anlam   : Türkçe anlamı
//   tur     : Kök fiile göre "duzenli" veya "duzensiz"
//   cekim   : Kök fiilin 6 formu (ön ek OLMADAN): ich, du, er, wir, ihr, sie
//             Site, ön eki otomatik olarak sona ekler: "stehe ... auf"
//   degisen : Gövdesi değişen formlar (0 = ich, 1 = du, 2 = er ...)
//   perfekt : Perfekt hâli (ge- ön ek ile kök arasına girer)
//   ornekDe / ornekTr : Örnek cümle
// =========================================================

const AYRILABILIR_FIILLER = [
  {
    onek: "auf", kok: "stehen", anlam: "kalkmak (yataktan)", tur: "duzensiz",
    cekim: ["stehe", "stehst", "steht", "stehen", "steht", "stehen"], degisen: [],
    perfekt: "ist aufgestanden",
    ornekDe: "Ich stehe um 7 Uhr auf.", ornekTr: "Saat 7'de kalkıyorum."
  },
  {
    onek: "auf", kok: "wachen", anlam: "uyanmak", tur: "duzenli",
    cekim: ["wache", "wachst", "wacht", "wachen", "wacht", "wachen"], degisen: [],
    perfekt: "ist aufgewacht",
    ornekDe: "Ich wache jeden Tag um 6 Uhr auf.", ornekTr: "Her gün saat 6'da uyanıyorum."
  },
  {
    onek: "an", kok: "rufen", anlam: "telefonla aramak", tur: "duzensiz",
    cekim: ["rufe", "rufst", "ruft", "rufen", "ruft", "rufen"], degisen: [],
    perfekt: "hat angerufen",
    ornekDe: "Ich rufe dich morgen an.", ornekTr: "Seni yarın ararım."
  },
  {
    onek: "ein", kok: "kaufen", anlam: "alışveriş yapmak", tur: "duzenli",
    cekim: ["kaufe", "kaufst", "kauft", "kaufen", "kauft", "kaufen"], degisen: [],
    perfekt: "hat eingekauft",
    ornekDe: "Wir kaufen am Samstag ein.", ornekTr: "Cumartesi alışveriş yapıyoruz."
  },
  {
    onek: "fern", kok: "sehen", anlam: "televizyon izlemek", tur: "duzensiz",
    cekim: ["sehe", "siehst", "sieht", "sehen", "seht", "sehen"], degisen: [1, 2],
    perfekt: "hat ferngesehen",
    ornekDe: "Am Abend sehe ich fern.", ornekTr: "Akşamları televizyon izliyorum."
  },
  {
    onek: "auf", kok: "räumen", anlam: "toplamak, derleyip toparlamak", tur: "duzenli",
    cekim: ["räume", "räumst", "räumt", "räumen", "räumt", "räumen"], degisen: [],
    perfekt: "hat aufgeräumt",
    ornekDe: "Ich räume mein Zimmer auf.", ornekTr: "Odamı topluyorum."
  },
  {
    onek: "an", kok: "fangen", anlam: "başlamak", tur: "duzensiz",
    cekim: ["fange", "fängst", "fängt", "fangen", "fangt", "fangen"], degisen: [1, 2],
    perfekt: "hat angefangen",
    ornekDe: "Der Kurs fängt um 9 Uhr an.", ornekTr: "Kurs saat 9'da başlıyor."
  },
  {
    onek: "auf", kok: "hören", anlam: "bitmek; bırakmak", tur: "duzenli",
    cekim: ["höre", "hörst", "hört", "hören", "hört", "hören"], degisen: [],
    perfekt: "hat aufgehört",
    ornekDe: "Der Unterricht hört um 12 Uhr auf.", ornekTr: "Ders saat 12'de bitiyor."
  },
  {
    onek: "auf", kok: "machen", anlam: "açmak", tur: "duzenli",
    cekim: ["mache", "machst", "macht", "machen", "macht", "machen"], degisen: [],
    perfekt: "hat aufgemacht",
    ornekDe: "Er macht die Tür auf.", ornekTr: "O kapıyı açıyor."
  },
  {
    onek: "zu", kok: "machen", anlam: "kapatmak", tur: "duzenli",
    cekim: ["mache", "machst", "macht", "machen", "macht", "machen"], degisen: [],
    perfekt: "hat zugemacht",
    ornekDe: "Ich mache das Fenster zu.", ornekTr: "Pencereyi kapatıyorum."
  },
  {
    onek: "an", kok: "kommen", anlam: "varmak, ulaşmak", tur: "duzensiz",
    cekim: ["komme", "kommst", "kommt", "kommen", "kommt", "kommen"], degisen: [],
    perfekt: "ist angekommen",
    ornekDe: "Der Zug kommt um 10 Uhr an.", ornekTr: "Tren saat 10'da varıyor."
  },
  {
    onek: "ab", kok: "fahren", anlam: "(araç) kalkmak, hareket etmek", tur: "duzensiz",
    cekim: ["fahre", "fährst", "fährt", "fahren", "fahrt", "fahren"], degisen: [1, 2],
    perfekt: "ist abgefahren",
    ornekDe: "Der Bus fährt um 8 Uhr ab.", ornekTr: "Otobüs saat 8'de kalkıyor."
  },
  {
    onek: "ein", kok: "steigen", anlam: "(araca) binmek", tur: "duzensiz",
    cekim: ["steige", "steigst", "steigt", "steigen", "steigt", "steigen"], degisen: [],
    perfekt: "ist eingestiegen",
    ornekDe: "Wir steigen in den Bus ein.", ornekTr: "Otobüse biniyoruz."
  },
  {
    onek: "aus", kok: "steigen", anlam: "(araçtan) inmek", tur: "duzensiz",
    cekim: ["steige", "steigst", "steigt", "steigen", "steigt", "steigen"], degisen: [],
    perfekt: "ist ausgestiegen",
    ornekDe: "Wir steigen am Bahnhof aus.", ornekTr: "İstasyonda iniyoruz."
  },
  {
    onek: "um", kok: "steigen", anlam: "aktarma yapmak", tur: "duzensiz",
    cekim: ["steige", "steigst", "steigt", "steigen", "steigt", "steigen"], degisen: [],
    perfekt: "ist umgestiegen",
    ornekDe: "Du steigst in Köln um.", ornekTr: "Köln'de aktarma yapıyorsun."
  },
  {
    onek: "mit", kok: "kommen", anlam: "birlikte gelmek", tur: "duzensiz",
    cekim: ["komme", "kommst", "kommt", "kommen", "kommt", "kommen"], degisen: [],
    perfekt: "ist mitgekommen",
    ornekDe: "Kommst du mit?", ornekTr: "Sen de geliyor musun?"
  },
  {
    onek: "mit", kok: "bringen", anlam: "yanında getirmek", tur: "duzensiz",
    cekim: ["bringe", "bringst", "bringt", "bringen", "bringt", "bringen"], degisen: [],
    perfekt: "hat mitgebracht",
    ornekDe: "Ich bringe einen Kuchen mit.", ornekTr: "Bir pasta getiriyorum."
  },
  {
    onek: "zurück", kok: "kommen", anlam: "geri gelmek", tur: "duzensiz",
    cekim: ["komme", "kommst", "kommt", "kommen", "kommt", "kommen"], degisen: [],
    perfekt: "ist zurückgekommen",
    ornekDe: "Wann kommst du zurück?", ornekTr: "Ne zaman geri geliyorsun?"
  },
  {
    onek: "aus", kok: "gehen", anlam: "dışarı çıkmak (eğlenmeye)", tur: "duzensiz",
    cekim: ["gehe", "gehst", "geht", "gehen", "geht", "gehen"], degisen: [],
    perfekt: "ist ausgegangen",
    ornekDe: "Am Freitag gehen wir aus.", ornekTr: "Cuma günü dışarı çıkıyoruz."
  },
  {
    onek: "ein", kok: "laden", anlam: "davet etmek", tur: "duzensiz",
    cekim: ["lade", "lädst", "lädt", "laden", "ladet", "laden"], degisen: [1, 2],
    perfekt: "hat eingeladen",
    ornekDe: "Ich lade dich zu meinem Geburtstag ein.", ornekTr: "Seni doğum günüme davet ediyorum."
  },
  {
    onek: "vor", kok: "stellen", anlam: "tanıtmak", tur: "duzenli",
    cekim: ["stelle", "stellst", "stellt", "stellen", "stellt", "stellen"], degisen: [],
    perfekt: "hat vorgestellt",
    ornekDe: "Ich stelle dir meinen Freund vor.", ornekTr: "Sana arkadaşımı tanıtıyorum."
  },
  {
    onek: "kennen", kok: "lernen", anlam: "tanışmak, tanımak", tur: "duzenli",
    cekim: ["lerne", "lernst", "lernt", "lernen", "lernt", "lernen"], degisen: [],
    perfekt: "hat kennengelernt",
    ornekDe: "Im Kurs lerne ich neue Leute kennen.", ornekTr: "Kursta yeni insanlarla tanışıyorum."
  },
  {
    onek: "aus", kok: "füllen", anlam: "(form) doldurmak", tur: "duzenli",
    cekim: ["fülle", "füllst", "füllt", "füllen", "füllt", "füllen"], degisen: [],
    perfekt: "hat ausgefüllt",
    ornekDe: "Bitte füllen Sie das Formular aus.", ornekTr: "Lütfen formu doldurun."
  },
  {
    onek: "an", kok: "ziehen", anlam: "giymek", tur: "duzensiz",
    cekim: ["ziehe", "ziehst", "zieht", "ziehen", "zieht", "ziehen"], degisen: [],
    perfekt: "hat angezogen",
    ornekDe: "Ich ziehe eine Jacke an.", ornekTr: "Bir ceket giyiyorum."
  },
  {
    onek: "aus", kok: "ziehen", anlam: "(giysi) çıkarmak; evden taşınmak", tur: "duzensiz",
    cekim: ["ziehe", "ziehst", "zieht", "ziehen", "zieht", "ziehen"], degisen: [],
    perfekt: "hat ausgezogen",
    ornekDe: "Er zieht die Schuhe aus.", ornekTr: "O ayakkabılarını çıkarıyor."
  },
  {
    onek: "ab", kok: "holen", anlam: "(birini/bir şeyi) gidip almak", tur: "duzenli",
    cekim: ["hole", "holst", "holt", "holen", "holt", "holen"], degisen: [],
    perfekt: "hat abgeholt",
    ornekDe: "Ich hole dich am Bahnhof ab.", ornekTr: "Seni istasyondan alırım."
  },
  {
    onek: "aus", kok: "sehen", anlam: "görünmek", tur: "duzensiz",
    cekim: ["sehe", "siehst", "sieht", "sehen", "seht", "sehen"], degisen: [1, 2],
    perfekt: "hat ausgesehen",
    ornekDe: "Du siehst müde aus.", ornekTr: "Yorgun görünüyorsun."
  },
  {
    onek: "zu", kok: "hören", anlam: "dinlemek (dikkatle)", tur: "duzenli",
    cekim: ["höre", "hörst", "hört", "hören", "hört", "hören"], degisen: [],
    perfekt: "hat zugehört",
    ornekDe: "Die Schüler hören gut zu.", ornekTr: "Öğrenciler dikkatle dinliyor."
  }
];

// Ayrılmayan ön ekli fiiller (karşılaştırma için)
const AYRILMAYAN_FIILLER = [
  { fiil: "besuchen", onek: "be", anlam: "ziyaret etmek", ornekDe: "Ich besuche meine Oma.", ornekTr: "Büyükannemi ziyaret ediyorum.", perfekt: "hat besucht" },
  { fiil: "bekommen", onek: "be", anlam: "almak, elde etmek", ornekDe: "Ich bekomme ein Geschenk.", ornekTr: "Bir hediye alıyorum.", perfekt: "hat bekommen" },
  { fiil: "bezahlen", onek: "be", anlam: "ödemek", ornekDe: "Er bezahlt die Rechnung.", ornekTr: "Hesabı o ödüyor.", perfekt: "hat bezahlt" },
  { fiil: "verstehen", onek: "ver", anlam: "anlamak", ornekDe: "Ich verstehe das nicht.", ornekTr: "Bunu anlamıyorum.", perfekt: "hat verstanden" },
  { fiil: "vergessen", onek: "ver", anlam: "unutmak", ornekDe: "Ich vergesse oft meinen Schlüssel.", ornekTr: "Anahtarımı sık sık unutuyorum.", perfekt: "hat vergessen" },
  { fiil: "verkaufen", onek: "ver", anlam: "satmak", ornekDe: "Er verkauft sein Auto.", ornekTr: "Arabasını satıyor.", perfekt: "hat verkauft" },
  { fiil: "erklären", onek: "er", anlam: "açıklamak", ornekDe: "Die Lehrerin erklärt die Grammatik.", ornekTr: "Öğretmen dil bilgisini açıklıyor.", perfekt: "hat erklärt" },
  { fiil: "erzählen", onek: "er", anlam: "anlatmak", ornekDe: "Opa erzählt eine Geschichte.", ornekTr: "Dede bir hikâye anlatıyor.", perfekt: "hat erzählt" },
  { fiil: "gehören", onek: "ge", anlam: "ait olmak", ornekDe: "Das Buch gehört mir.", ornekTr: "Kitap bana ait.", perfekt: "hat gehört" },
  { fiil: "empfehlen", onek: "emp", anlam: "tavsiye etmek", ornekDe: "Ich empfehle die Suppe.", ornekTr: "Çorbayı tavsiye ederim.", perfekt: "hat empfohlen" }
];
