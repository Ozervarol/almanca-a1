// =========================================================
// Ana sayfa: Günün Kelimesi, sayılar ve fiil önizlemesi
// =========================================================

function gununKelimesiniGoster() {
  const simdi = new Date();
  // Tarihe göre sabit bir gün numarası: gün boyunca hep aynı kelime çıkar
  const gunNo = Math.floor(Date.UTC(simdi.getFullYear(), simdi.getMonth(), simdi.getDate()) / 86400000);
  const k = GUNUN_KELIMELERI[gunNo % GUNUN_KELIMELERI.length];

  document.getElementById("bugun").textContent =
    simdi.toLocaleDateString("tr-TR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

  const art = document.getElementById("gk-artikel");
  if (k.artikel) {
    art.textContent = k.artikel;
    art.className = "article " + k.artikel;
  } else {
    art.style.display = "none";
  }

  document.getElementById("gk-de").textContent = k.de;
  document.getElementById("gk-tr").textContent = k.tr;
  document.getElementById("gk-ornek-de").textContent = k.ornekDe;
  document.getElementById("gk-ornek-tr").textContent = k.ornekTr;
  document.getElementById("gk-dinle").dataset.say = (k.artikel ? k.artikel + " " : "") + k.de + ". " + k.ornekDe;
}

// Kategori kartlarındaki sayılar
document.getElementById("sayi-fiil").textContent = `${FIILLER.length} fiil · alıştırma`;
document.getElementById("sayi-ayr").textContent = `${AYRILABILIR_FIILLER.length} ayrılabilir fiil · alıştırma`;
document.getElementById("sayi-isim").textContent = `${ISIMLER.length} kelime · artikel oyunu`;

// Fiil önizlemesi: her türden bir örnek
const onizleme = ["machen", "fahren", "können"]
  .map(m => FIILLER.find(v => v.mastar === m))
  .filter(Boolean);
document.getElementById("fiil-onizleme").innerHTML = onizleme.map(fiilKarti).join("");

gununKelimesiniGoster();
