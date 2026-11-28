// =========================================================
// FİİLLER — A1 seviyesi
// ---------------------------------------------------------
// Yeni fiil eklemek için aşağıdaki listeye bir blok kopyalayıp düzenleyin.
//
//   mastar     : Fiilin mastar hâli (machen)
//   anlam      : Türkçe anlamı
//   tur        : "duzenli" | "duzensiz" | "modal" | "ozel"
//   cekim      : 6 form, sırası: ich, du, er/sie/es, wir, ihr, sie/Sie
//   degisen    : Gövdesi değişen formların sıra numaraları (0 = ich, 1 = du, 2 = er ...)
//                Bu formlar sitede sarı ile işaretlenir. Yoksa boş bırakın: []
//   perfekt    : Perfekt (geçmiş zaman) hâli, ör. "hat gemacht" (yoksa silin)
//   prateritum : İsteğe bağlı; ör. "war" (sein için)
//   not        : İsteğe bağlı kısa açıklama
//   ornekDe / ornekTr : Örnek cümle ve Türkçesi
// =========================================================

const FIILLER = [
  // ---------------- DÜZENLİ FİİLLER ----------------
  {
    mastar: "machen", anlam: "yapmak", tur: "duzenli",
    cekim: ["mache", "machst", "macht", "machen", "macht", "machen"], degisen: [],
    perfekt: "hat gemacht",
    ornekDe: "Was machst du am Wochenende?", ornekTr: "Hafta sonu ne yapıyorsun?"
  },
  {
    mastar: "lernen", anlam: "öğrenmek", tur: "duzenli",
    cekim: ["lerne", "lernst", "lernt", "lernen", "lernt", "lernen"], degisen: [],
    perfekt: "hat gelernt",
    ornekDe: "Ich lerne jeden Tag Deutsch.", ornekTr: "Her gün Almanca öğreniyorum."
  },
  {
    mastar: "wohnen", anlam: "oturmak, ikamet etmek", tur: "duzenli",
    cekim: ["wohne", "wohnst", "wohnt", "wohnen", "wohnt", "wohnen"], degisen: [],
    perfekt: "hat gewohnt",
    ornekDe: "Wo wohnst du?", ornekTr: "Nerede oturuyorsun?"
  },
  {
    mastar: "spielen", anlam: "oynamak; (enstrüman) çalmak", tur: "duzenli",
    cekim: ["spiele", "spielst", "spielt", "spielen", "spielt", "spielen"], degisen: [],
    perfekt: "hat gespielt",
    ornekDe: "Die Kinder spielen im Garten.", ornekTr: "Çocuklar bahçede oynuyor."
  },
  {
    mastar: "kaufen", anlam: "satın almak", tur: "duzenli",
    cekim: ["kaufe", "kaufst", "kauft", "kaufen", "kauft", "kaufen"], degisen: [],
    perfekt: "hat gekauft",
    ornekDe: "Ich kaufe Brot und Milch.", ornekTr: "Ekmek ve süt alıyorum."
  },
  {
    mastar: "kochen", anlam: "yemek pişirmek", tur: "duzenli",
    cekim: ["koche", "kochst", "kocht", "kochen", "kocht", "kochen"], degisen: [],
    perfekt: "hat gekocht",
    ornekDe: "Mein Vater kocht heute Suppe.", ornekTr: "Babam bugün çorba pişiriyor."
  },
  {
    mastar: "hören", anlam: "duymak, dinlemek", tur: "duzenli",
    cekim: ["höre", "hörst", "hört", "hören", "hört", "hören"], degisen: [],
    perfekt: "hat gehört",
    ornekDe: "Ich höre gern Musik.", ornekTr: "Müzik dinlemeyi severim."
  },
  {
    mastar: "sagen", anlam: "söylemek", tur: "duzenli",
    cekim: ["sage", "sagst", "sagt", "sagen", "sagt", "sagen"], degisen: [],
    perfekt: "hat gesagt",
    ornekDe: "Was sagst du?", ornekTr: "Ne diyorsun?"
  },
  {
    mastar: "fragen", anlam: "sormak", tur: "duzenli",
    cekim: ["frage", "fragst", "fragt", "fragen", "fragt", "fragen"], degisen: [],
    perfekt: "hat gefragt",
    ornekDe: "Der Lehrer fragt die Schüler.", ornekTr: "Öğretmen öğrencilere soruyor."
  },
  {
    mastar: "brauchen", anlam: "ihtiyaç duymak", tur: "duzenli",
    cekim: ["brauche", "brauchst", "braucht", "brauchen", "braucht", "brauchen"], degisen: [],
    perfekt: "hat gebraucht",
    ornekDe: "Ich brauche einen Stift.", ornekTr: "Bir kaleme ihtiyacım var."
  },
  {
    mastar: "suchen", anlam: "aramak", tur: "duzenli",
    cekim: ["suche", "suchst", "sucht", "suchen", "sucht", "suchen"], degisen: [],
    perfekt: "hat gesucht",
    ornekDe: "Ich suche meinen Schlüssel.", ornekTr: "Anahtarımı arıyorum."
  },
  {
    mastar: "arbeiten", anlam: "çalışmak", tur: "duzenli",
    cekim: ["arbeite", "arbeitest", "arbeitet", "arbeiten", "arbeitet", "arbeiten"], degisen: [],
    perfekt: "hat gearbeitet",
    not: "Gövde -t ile bittiği için du, er ve ihr'de araya -e- girer.",
    ornekDe: "Meine Mutter arbeitet im Krankenhaus.", ornekTr: "Annem hastanede çalışıyor."
  },
  {
    mastar: "warten", anlam: "beklemek", tur: "duzenli",
    cekim: ["warte", "wartest", "wartet", "warten", "wartet", "warten"], degisen: [],
    perfekt: "hat gewartet",
    not: "Gövde -t ile bittiği için araya -e- girer.",
    ornekDe: "Ich warte auf den Bus.", ornekTr: "Otobüsü bekliyorum."
  },
  {
    mastar: "tanzen", anlam: "dans etmek", tur: "duzenli",
    cekim: ["tanze", "tanzt", "tanzt", "tanzen", "tanzt", "tanzen"], degisen: [],
    perfekt: "hat getanzt",
    not: "Gövde -z ile bittiği için du'da sadece -t eklenir (tanzt).",
    ornekDe: "Wir tanzen gern.", ornekTr: "Dans etmeyi severiz."
  },
  {
    mastar: "reisen", anlam: "seyahat etmek", tur: "duzenli",
    cekim: ["reise", "reist", "reist", "reisen", "reist", "reisen"], degisen: [],
    perfekt: "ist gereist",
    not: "Gövde -s ile bittiği için du'da sadece -t eklenir. Perfekt'te sein kullanılır.",
    ornekDe: "Ich reise gern nach Spanien.", ornekTr: "İspanya'ya seyahat etmeyi severim."
  },
  {
    mastar: "studieren", anlam: "üniversitede okumak", tur: "duzenli",
    cekim: ["studiere", "studierst", "studiert", "studieren", "studiert", "studieren"], degisen: [],
    perfekt: "hat studiert",
    not: "-ieren ile biten fiiller Perfekt'te ge- almaz.",
    ornekDe: "Sie studiert Medizin.", ornekTr: "O tıp okuyor."
  },
  {
    mastar: "besuchen", anlam: "ziyaret etmek", tur: "duzenli",
    cekim: ["besuche", "besuchst", "besucht", "besuchen", "besucht", "besuchen"], degisen: [],
    perfekt: "hat besucht",
    not: "be- ayrılmayan bir ön ektir; Perfekt'te ge- almaz.",
    ornekDe: "Am Sonntag besuche ich meine Oma.", ornekTr: "Pazar günü büyükannemi ziyaret ediyorum."
  },
  {
    mastar: "bezahlen", anlam: "ödemek", tur: "duzenli",
    cekim: ["bezahle", "bezahlst", "bezahlt", "bezahlen", "bezahlt", "bezahlen"], degisen: [],
    perfekt: "hat bezahlt",
    ornekDe: "Ich bezahle mit Karte.", ornekTr: "Kartla ödüyorum."
  },

  // ---------------- ÇOK DÜZENSİZ (sein / haben / werden) ----------------
  {
    mastar: "sein", anlam: "olmak (-dır, -dir)", tur: "ozel",
    cekim: ["bin", "bist", "ist", "sind", "seid", "sind"], degisen: [0, 1, 2, 3, 4, 5],
    perfekt: "ist gewesen", prateritum: "war",
    not: "Almancanın en önemli fiili. Tamamen düzensiz, ezberlenmeli!",
    ornekDe: "Ich bin Student.", ornekTr: "Ben öğrenciyim."
  },
  {
    mastar: "haben", anlam: "sahip olmak (-si var)", tur: "ozel",
    cekim: ["habe", "hast", "hat", "haben", "habt", "haben"], degisen: [1, 2],
    perfekt: "hat gehabt", prateritum: "hatte",
    not: "du hast, er hat: 'b' düşer.",
    ornekDe: "Ich habe einen Bruder.", ornekTr: "Bir erkek kardeşim var."
  },
  {
    mastar: "werden", anlam: "olmak (dönüşmek)", tur: "ozel",
    cekim: ["werde", "wirst", "wird", "werden", "werdet", "werden"], degisen: [1, 2],
    perfekt: "ist geworden",
    ornekDe: "Er wird Arzt.", ornekTr: "O doktor oluyor."
  },
  {
    mastar: "wissen", anlam: "bilmek (bilgi)", tur: "ozel",
    cekim: ["weiß", "weißt", "weiß", "wissen", "wisst", "wissen"], degisen: [0, 1, 2],
    perfekt: "hat gewusst",
    not: "ich ve er/sie/es aynıdır: weiß.",
    ornekDe: "Ich weiß es nicht.", ornekTr: "Bilmiyorum."
  },

  // ---------------- DÜZENSİZ FİİLLER ----------------
  {
    mastar: "fahren", anlam: "(araçla) gitmek, sürmek", tur: "duzensiz",
    cekim: ["fahre", "fährst", "fährt", "fahren", "fahrt", "fahren"], degisen: [1, 2],
    perfekt: "ist gefahren",
    not: "a → ä (sadece du ve er/sie/es).",
    ornekDe: "Er fährt mit dem Bus.", ornekTr: "O otobüsle gidiyor."
  },
  {
    mastar: "schlafen", anlam: "uyumak", tur: "duzensiz",
    cekim: ["schlafe", "schläfst", "schläft", "schlafen", "schlaft", "schlafen"], degisen: [1, 2],
    perfekt: "hat geschlafen",
    not: "a → ä",
    ornekDe: "Das Baby schläft.", ornekTr: "Bebek uyuyor."
  },
  {
    mastar: "laufen", anlam: "koşmak; yürümek", tur: "duzensiz",
    cekim: ["laufe", "läufst", "läuft", "laufen", "lauft", "laufen"], degisen: [1, 2],
    perfekt: "ist gelaufen",
    not: "au → äu",
    ornekDe: "Ich laufe jeden Morgen im Park.", ornekTr: "Her sabah parkta koşuyorum."
  },
  {
    mastar: "essen", anlam: "yemek yemek", tur: "duzensiz",
    cekim: ["esse", "isst", "isst", "essen", "esst", "essen"], degisen: [1, 2],
    perfekt: "hat gegessen",
    not: "e → i",
    ornekDe: "Was isst du gern?", ornekTr: "Ne yemeyi seversin?"
  },
  {
    mastar: "sprechen", anlam: "konuşmak", tur: "duzensiz",
    cekim: ["spreche", "sprichst", "spricht", "sprechen", "sprecht", "sprechen"], degisen: [1, 2],
    perfekt: "hat gesprochen",
    not: "e → i",
    ornekDe: "Sprichst du Deutsch?", ornekTr: "Almanca konuşuyor musun?"
  },
  {
    mastar: "helfen", anlam: "yardım etmek", tur: "duzensiz",
    cekim: ["helfe", "hilfst", "hilft", "helfen", "helft", "helfen"], degisen: [1, 2],
    perfekt: "hat geholfen",
    not: "e → i",
    ornekDe: "Er hilft seiner Mutter.", ornekTr: "Annesine yardım ediyor."
  },
  {
    mastar: "nehmen", anlam: "almak", tur: "duzensiz",
    cekim: ["nehme", "nimmst", "nimmt", "nehmen", "nehmt", "nehmen"], degisen: [1, 2],
    perfekt: "hat genommen",
    not: "e → i (ve h düşer, m ikileşir).",
    ornekDe: "Ich nehme einen Kaffee.", ornekTr: "Bir kahve alıyorum."
  },
  {
    mastar: "geben", anlam: "vermek", tur: "duzensiz",
    cekim: ["gebe", "gibst", "gibt", "geben", "gebt", "geben"], degisen: [1, 2],
    perfekt: "hat gegeben",
    not: "e → i",
    ornekDe: "Er gibt mir das Buch.", ornekTr: "Bana kitabı veriyor."
  },
  {
    mastar: "treffen", anlam: "buluşmak, rastlamak", tur: "duzensiz",
    cekim: ["treffe", "triffst", "trifft", "treffen", "trefft", "treffen"], degisen: [1, 2],
    perfekt: "hat getroffen",
    not: "e → i",
    ornekDe: "Ich treffe heute meine Freunde.", ornekTr: "Bugün arkadaşlarımla buluşuyorum."
  },
  {
    mastar: "sehen", anlam: "görmek", tur: "duzensiz",
    cekim: ["sehe", "siehst", "sieht", "sehen", "seht", "sehen"], degisen: [1, 2],
    perfekt: "hat gesehen",
    not: "e → ie",
    ornekDe: "Siehst du das Haus dort?", ornekTr: "Oradaki evi görüyor musun?"
  },
  {
    mastar: "lesen", anlam: "okumak", tur: "duzensiz",
    cekim: ["lese", "liest", "liest", "lesen", "lest", "lesen"], degisen: [1, 2],
    perfekt: "hat gelesen",
    not: "e → ie",
    ornekDe: "Sie liest ein Buch.", ornekTr: "O bir kitap okuyor."
  },
  {
    mastar: "gehen", anlam: "gitmek (yürüyerek)", tur: "duzensiz",
    cekim: ["gehe", "gehst", "geht", "gehen", "geht", "gehen"], degisen: [],
    perfekt: "ist gegangen",
    not: "Şimdiki zamanda düzenli çekilir; düzensizliği geçmiş zamanda görülür.",
    ornekDe: "Ich gehe nach Hause.", ornekTr: "Eve gidiyorum."
  },
  {
    mastar: "kommen", anlam: "gelmek", tur: "duzensiz",
    cekim: ["komme", "kommst", "kommt", "kommen", "kommt", "kommen"], degisen: [],
    perfekt: "ist gekommen",
    not: "Şimdiki zamanda düzenli çekilir.",
    ornekDe: "Woher kommst du?", ornekTr: "Nerelisin? (Nereden geliyorsun?)"
  },
  {
    mastar: "trinken", anlam: "içmek", tur: "duzensiz",
    cekim: ["trinke", "trinkst", "trinkt", "trinken", "trinkt", "trinken"], degisen: [],
    perfekt: "hat getrunken",
    not: "Şimdiki zamanda düzenli çekilir.",
    ornekDe: "Ich trinke gern Tee.", ornekTr: "Çay içmeyi severim."
  },
  {
    mastar: "schreiben", anlam: "yazmak", tur: "duzensiz",
    cekim: ["schreibe", "schreibst", "schreibt", "schreiben", "schreibt", "schreiben"], degisen: [],
    perfekt: "hat geschrieben",
    ornekDe: "Ich schreibe eine E-Mail.", ornekTr: "Bir e-posta yazıyorum."
  },
  {
    mastar: "finden", anlam: "bulmak; (bir şey hakkında) düşünmek", tur: "duzensiz",
    cekim: ["finde", "findest", "findet", "finden", "findet", "finden"], degisen: [],
    perfekt: "hat gefunden",
    not: "Gövde -d ile bittiği için araya -e- girer.",
    ornekDe: "Ich finde das Buch toll.", ornekTr: "Kitabı harika buluyorum."
  },
  {
    mastar: "heißen", anlam: "adı ... olmak", tur: "duzensiz",
    cekim: ["heiße", "heißt", "heißt", "heißen", "heißt", "heißen"], degisen: [],
    perfekt: "hat geheißen",
    not: "Gövde -ß ile bittiği için du'da sadece -t eklenir.",
    ornekDe: "Wie heißt du?", ornekTr: "Adın ne?"
  },
  {
    mastar: "bleiben", anlam: "kalmak", tur: "duzensiz",
    cekim: ["bleibe", "bleibst", "bleibt", "bleiben", "bleibt", "bleiben"], degisen: [],
    perfekt: "ist geblieben",
    ornekDe: "Heute bleibe ich zu Hause.", ornekTr: "Bugün evde kalıyorum."
  },

  // ---------------- MODAL FİİLLER ----------------
  {
    mastar: "können", anlam: "-ebilmek (yetenek, imkân)", tur: "modal",
    cekim: ["kann", "kannst", "kann", "können", "könnt", "können"], degisen: [0, 1, 2],
    prateritum: "konnte",
    not: "ich ve er/sie/es'te ek yok. İkinci fiil cümle sonunda mastar hâlinde.",
    ornekDe: "Ich kann gut schwimmen.", ornekTr: "İyi yüzebilirim."
  },
  {
    mastar: "müssen", anlam: "-meli, zorunda olmak", tur: "modal",
    cekim: ["muss", "musst", "muss", "müssen", "müsst", "müssen"], degisen: [0, 1, 2],
    prateritum: "musste",
    ornekDe: "Ich muss heute arbeiten.", ornekTr: "Bugün çalışmak zorundayım."
  },
  {
    mastar: "wollen", anlam: "istemek (niyet)", tur: "modal",
    cekim: ["will", "willst", "will", "wollen", "wollt", "wollen"], degisen: [0, 1, 2],
    prateritum: "wollte",
    ornekDe: "Wir wollen ins Kino gehen.", ornekTr: "Sinemaya gitmek istiyoruz."
  },
  {
    mastar: "dürfen", anlam: "-ebilmek (izin)", tur: "modal",
    cekim: ["darf", "darfst", "darf", "dürfen", "dürft", "dürfen"], degisen: [0, 1, 2],
    prateritum: "durfte",
    ornekDe: "Darf ich das Fenster öffnen?", ornekTr: "Pencereyi açabilir miyim?"
  },
  {
    mastar: "sollen", anlam: "-meli (tavsiye, başkasının isteği)", tur: "modal",
    cekim: ["soll", "sollst", "soll", "sollen", "sollt", "sollen"], degisen: [0, 2],
    prateritum: "sollte",
    ornekDe: "Du sollst mehr Wasser trinken.", ornekTr: "Daha çok su içmelisin."
  },
  {
    mastar: "möchten", anlam: "istemek (kibar)", tur: "modal",
    cekim: ["möchte", "möchtest", "möchte", "möchten", "möchtet", "möchten"], degisen: [0, 2],
    prateritum: "wollte",
    not: "Kibar istek için kullanılır: restoranda, alışverişte.",
    ornekDe: "Ich möchte einen Tee, bitte.", ornekTr: "Bir çay istiyorum, lütfen."
  }
];
