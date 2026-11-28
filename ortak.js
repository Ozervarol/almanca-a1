// =========================================================
// Almanca A1 — Tüm sayfalarda kullanılan ortak fonksiyonlar
// =========================================================

// Kişi zamirleri (fiil tablolarındaki sıra)
const ZAMIRLER = ["ich (ben)", "du (sen)", "er/sie/es (o)", "wir (biz)", "ihr (siz)", "sie/Sie (onlar/siz)"];
const ZAMIRLER_KISA = ["ich", "du", "er/sie/es", "wir", "ihr", "sie/Sie"];

// Tarayıcının sesli okuma özelliği ile Almanca telaffuz
function seslendir(metin) {
  if (!("speechSynthesis" in window)) {
    alert("Tarayıcınız sesli okumayı desteklemiyor.");
    return;
  }
  const u = new SpeechSynthesisUtterance(metin);
  u.lang = "de-DE";
  u.rate = 0.85;
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
}

// data-say="..." özelliği olan her düğme tıklandığında o metni okur
document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-say]");
  if (btn) seslendir(btn.dataset.say);
});

// Dinle düğmesi HTML'i
function dinleButonu(metin, kucuk = true) {
  const guvenli = String(metin).replace(/"/g, "&quot;");
  return `<button class="speak${kucuk ? " small" : ""}" data-say="${guvenli}" title="Dinle" aria-label="Dinle">🔊</button>`;
}

// Türkçe karakterleri dikkate alan küçük harfe çevirme (arama için)
function kucult(s) {
  return String(s).toLocaleLowerCase("tr-TR");
}

// Diziden rastgele eleman
function rastgele(dizi) {
  return dizi[Math.floor(Math.random() * dizi.length)];
}

// Fiil formunda: gövde normal, ek kırmızı; gövdesi değişen form sarı
function formuIsaretle(form, kok, degisti) {
  if (degisti) return `<span class="changed">${form}</span>`;
  if (kok && form.startsWith(kok) && form.length > kok.length) {
    return `${kok}<span class="end">${form.slice(kok.length)}</span>`;
  }
  return form;
}

// Bir fiil için kart HTML'i (Ana sayfa ve Fiiller sayfası kullanır)
function fiilKarti(v) {
  const kok = v.mastar.replace(/en$/, "").replace(/n$/, "");
  const degisenler = v.degisen || [];
  const satirlar = ZAMIRLER.map((z, i) =>
    `<tr><td>${z}</td><td>${formuIsaretle(v.cekim[i], kok, degisenler.includes(i))}</td></tr>`
  ).join("");

  let rozetler = "";
  if (v.tur === "duzenli") rozetler += `<span class="badge regular">Düzenli</span>`;
  if (v.tur === "duzensiz") rozetler += `<span class="badge irregular">Düzensiz</span>`;
  if (v.tur === "modal") rozetler += `<span class="badge modal">Modal</span>`;
  if (degisenler.length && v.tur !== "modal" && v.tur !== "ozel") rozetler += `<span class="badge change">Gövde değişir</span>`;
  if (v.tur === "ozel") rozetler += `<span class="badge irregular">Çok düzensiz</span>`;

  let gecmis = "";
  if (v.perfekt) gecmis += `<p class="past"><span>Perfekt (geçmiş):</span> <b>${v.perfekt}</b></p>`;
  if (v.prateritum) gecmis += `<p class="past"><span>Präteritum (geçmiş):</span> <b>${v.prateritum}</b></p>`;

  return `
    <article class="verb-card">
      <div class="verb-head">
        <div class="verb-title">
          <span class="verb-name">${v.mastar}</span>
          ${dinleButonu(v.mastar + ". " + v.cekim.map((f, i) => ZAMIRLER_KISA[i].split("/")[0] + " " + f).join(", "))}
        </div>
        <div class="badges">${rozetler}</div>
      </div>
      <p class="verb-meaning">${v.anlam}</p>
      ${v.not ? `<p class="verb-note">💡 ${v.not}</p>` : ""}
      <table class="conj">${satirlar}</table>
      ${gecmis}
      <div class="verb-ex">
        <div>
          <p class="ex-de">${v.ornekDe}</p>
          <p class="ex-tr">${v.ornekTr}</p>
        </div>
        ${dinleButonu(v.ornekDe)}
      </div>
    </article>`;
}
