// =========================================================
// GÜNÜN KELİMESİ listesi
// ---------------------------------------------------------
// Her gün listede sıradaki kelime gösterilir; liste bitince başa döner.
// Yeni kelime eklemek için bir satır kopyalayıp düzenleyin.
//   artikel : "der" | "die" | "das" (fiil/sıfat için boş bırakın: "")
// =========================================================

const GUNUN_KELIMELERI = [
  { artikel: "der", de: "Apfel", tr: "elma", ornekDe: "Ich esse einen Apfel.", ornekTr: "Bir elma yiyorum." },
  { artikel: "das", de: "Buch", tr: "kitap", ornekDe: "Das Buch ist interessant.", ornekTr: "Kitap ilginç." },
  { artikel: "die", de: "Schule", tr: "okul", ornekDe: "Die Schule beginnt um acht Uhr.", ornekTr: "Okul saat sekizde başlıyor." },
  { artikel: "der", de: "Hund", tr: "köpek", ornekDe: "Der Hund spielt im Garten.", ornekTr: "Köpek bahçede oynuyor." },
  { artikel: "die", de: "Katze", tr: "kedi", ornekDe: "Die Katze schläft.", ornekTr: "Kedi uyuyor." },
  { artikel: "das", de: "Haus", tr: "ev", ornekDe: "Unser Haus ist groß.", ornekTr: "Evimiz büyük." },
  { artikel: "der", de: "Tisch", tr: "masa", ornekDe: "Das Buch liegt auf dem Tisch.", ornekTr: "Kitap masanın üstünde duruyor." },
  { artikel: "die", de: "Stadt", tr: "şehir", ornekDe: "Berlin ist eine große Stadt.", ornekTr: "Berlin büyük bir şehir." },
  { artikel: "das", de: "Wasser", tr: "su", ornekDe: "Ich trinke Wasser.", ornekTr: "Su içiyorum." },
  { artikel: "die", de: "Familie", tr: "aile", ornekDe: "Meine Familie wohnt in Köln.", ornekTr: "Ailem Köln'de oturuyor." },
  { artikel: "das", de: "Auto", tr: "araba", ornekDe: "Das Auto ist rot.", ornekTr: "Araba kırmızı." },
  { artikel: "der", de: "Kaffee", tr: "kahve", ornekDe: "Ich trinke gern Kaffee.", ornekTr: "Kahve içmeyi severim." },
  { artikel: "die", de: "Woche", tr: "hafta", ornekDe: "Die Woche hat sieben Tage.", ornekTr: "Haftada yedi gün vardır." },
  { artikel: "das", de: "Brot", tr: "ekmek", ornekDe: "Ich kaufe Brot.", ornekTr: "Ekmek alıyorum." },
  { artikel: "der", de: "Bahnhof", tr: "tren istasyonu", ornekDe: "Wo ist der Bahnhof?", ornekTr: "Tren istasyonu nerede?" },
  { artikel: "die", de: "Arbeit", tr: "iş", ornekDe: "Die Arbeit macht Spaß.", ornekTr: "İş eğlenceli." },
  { artikel: "das", de: "Zimmer", tr: "oda", ornekDe: "Mein Zimmer ist klein.", ornekTr: "Odam küçük." },
  { artikel: "der", de: "Lehrer", tr: "öğretmen (erkek)", ornekDe: "Der Lehrer ist nett.", ornekTr: "Öğretmen kibar." },
  { artikel: "die", de: "Uhr", tr: "saat", ornekDe: "Die Uhr ist neu.", ornekTr: "Saat yeni." },
  { artikel: "das", de: "Kind", tr: "çocuk", ornekDe: "Das Kind lacht.", ornekTr: "Çocuk gülüyor." },
  { artikel: "der", de: "Zug", tr: "tren", ornekDe: "Der Zug kommt um neun Uhr.", ornekTr: "Tren saat dokuzda geliyor." },
  { artikel: "die", de: "Milch", tr: "süt", ornekDe: "Die Milch ist kalt.", ornekTr: "Süt soğuk." },
  { artikel: "das", de: "Fenster", tr: "pencere", ornekDe: "Bitte mach das Fenster auf!", ornekTr: "Lütfen pencereyi aç!" },
  { artikel: "der", de: "Tag", tr: "gün", ornekDe: "Guten Tag!", ornekTr: "İyi günler!" },
  { artikel: "das", de: "Mädchen", tr: "kız çocuk", ornekDe: "Das Mädchen heißt Anna.", ornekTr: "Kızın adı Anna." },
  { artikel: "der", de: "Arzt", tr: "doktor", ornekDe: "Der Arzt ist sehr freundlich.", ornekTr: "Doktor çok güler yüzlü." },
  { artikel: "die", de: "Wohnung", tr: "daire", ornekDe: "Die Wohnung hat drei Zimmer.", ornekTr: "Dairede üç oda var." },
  { artikel: "das", de: "Fahrrad", tr: "bisiklet", ornekDe: "Ich fahre mit dem Fahrrad zur Arbeit.", ornekTr: "İşe bisikletle gidiyorum." },
  { artikel: "die", de: "Tasche", tr: "çanta", ornekDe: "Meine Tasche ist schwer.", ornekTr: "Çantam ağır." },
  { artikel: "der", de: "Schlüssel", tr: "anahtar", ornekDe: "Wo ist mein Schlüssel?", ornekTr: "Anahtarım nerede?" },
  { artikel: "das", de: "Wetter", tr: "hava (durumu)", ornekDe: "Das Wetter ist heute schön.", ornekTr: "Bugün hava güzel." },
  { artikel: "die", de: "Frage", tr: "soru", ornekDe: "Ich habe eine Frage.", ornekTr: "Bir sorum var." },
  { artikel: "der", de: "Geburtstag", tr: "doğum günü", ornekDe: "Wann hast du Geburtstag?", ornekTr: "Doğum günün ne zaman?" },
  { artikel: "das", de: "Wochenende", tr: "hafta sonu", ornekDe: "Schönes Wochenende!", ornekTr: "İyi hafta sonları!" },
  { artikel: "die", de: "Sprache", tr: "dil", ornekDe: "Deutsch ist eine schöne Sprache.", ornekTr: "Almanca güzel bir dil." },
  { artikel: "der", de: "Supermarkt", tr: "süpermarket", ornekDe: "Der Supermarkt ist um die Ecke.", ornekTr: "Süpermarket köşede." },
  { artikel: "das", de: "Geld", tr: "para", ornekDe: "Ich habe kein Geld.", ornekTr: "Hiç param yok." },
  { artikel: "die", de: "Zeit", tr: "zaman, vakit", ornekDe: "Hast du heute Zeit?", ornekTr: "Bugün vaktin var mı?" },
  { artikel: "der", de: "Name", tr: "isim", ornekDe: "Wie ist Ihr Name?", ornekTr: "Adınız nedir?" },
  { artikel: "das", de: "Essen", tr: "yemek", ornekDe: "Das Essen ist lecker.", ornekTr: "Yemek lezzetli." },
  { artikel: "", de: "lernen", tr: "öğrenmek", ornekDe: "Ich lerne Deutsch.", ornekTr: "Almanca öğreniyorum." },
  { artikel: "", de: "schön", tr: "güzel", ornekDe: "Das ist ein schönes Haus.", ornekTr: "Bu güzel bir ev." },
  { artikel: "", de: "danke", tr: "teşekkürler", ornekDe: "Danke schön!", ornekTr: "Çok teşekkürler!" },
  { artikel: "", de: "heute", tr: "bugün", ornekDe: "Heute ist Montag.", ornekTr: "Bugün pazartesi." },
  { artikel: "", de: "müde", tr: "yorgun, uykulu", ornekDe: "Ich bin sehr müde.", ornekTr: "Çok yorgunum." }
];
