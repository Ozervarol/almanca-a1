// =========================================================
// Ayrılabilir Fiiller sayfası: liste, arama, filtre ve alıştırma
// =========================================================

function ayrilabilirKart(v) {
  const mastar = v.onek + v.kok;
  const govde = v.kok.replace(/en$/, "").replace(/n$/, "");
  const degisenler = v.degisen || [];
  const satirlar = ZAMIRLER.map((z, i) =>
    `<tr><td>${z}</td><td>${formuIsaretle(v.cekim[i], govde, degisenler.includes(i))} … <span class="prefix">${v.onek}</span></td></tr>`
  ).join("");
  const rozet = v.tur === "duzenli"
    ? `<span class="badge regular">Düzenli</span>`
    : `<span class="badge irregular">Düzensiz</span>`;

  return `
    <article class="verb-card">
      <div class="verb-head">
        <div class="verb-title">
          <span class="verb-name"><span class="prefix">${v.onek}</span>${v.kok}</span>
          ${dinleButonu(mastar)}
        </div>
        <div class="badges">${rozet}</div>
      </div>
      <p class="verb-meaning">${v.anlam}</p>
      <table class="conj">${satirlar}</table>
      <p class="past"><span>Perfekt (geçmiş):</span> <b>${v.perfekt}</b></p>
      <div class="verb-ex">
        <div>
          <p class="ex-de">${v.ornekDe}</p>
          <p class="ex-tr">${v.ornekTr}</p>
        </div>
        ${dinleButonu(v.ornekDe)}
      </div>
    </article>`;
}

// Ön ek seçme kutusunu doldur
const onekler = [...new Set(AYRILABILIR_FIILLER.map(v => v.onek))].sort();
document.getElementById("onek-sec").innerHTML +=
  onekler.map(o => `<option value="${o}">${o}-</option>`).join("");

function listeyiGoster() {
  const aranan = kucult(document.getElementById("ara").value.trim());
  const onek = document.getElementById("onek-sec").value;
  const sonuc = AYRILABILIR_FIILLER.filter(v => {
    const mastar = kucult(v.onek + v.kok);
    return (!onek || v.onek === onek) &&
      (!aranan || mastar.includes(aranan) || kucult(v.anlam).includes(aranan));
  });
  document.getElementById("sayi").textContent = `${sonuc.length} fiil gösteriliyor`;
  document.getElementById("liste-kutu").innerHTML = sonuc.length
    ? sonuc.map(ayrilabilirKart).join("")
    : `<p class="empty">Aradığın fiil bulunamadı. 🤔</p>`;
}

document.getElementById("ara").addEventListener("input", listeyiGoster);
document.getElementById("onek-sec").addEventListener("change", listeyiGoster);

// Ayrılmayan ön ekli fiiller tablosu
document.getElementById("ayrilmayan-tablo").innerHTML =
  `<tr><th>Fiil</th><th>Anlam</th><th>Örnek</th></tr>` +
  AYRILMAYAN_FIILLER.map(f => `
    <tr>
      <td><b>${f.fiil}</b><br><span class="muted">${f.perfekt}</span></td>
      <td>${f.anlam}</td>
      <td>${f.ornekDe}<br><span class="ex-tr">${f.ornekTr}</span></td>
    </tr>`).join("");

// ---------------- Alıştırma ----------------
let dogru = 0, toplam = 0, cevaplandi = false, mevcut = null;

function yeniSoru() {
  mevcut = rastgele(AYRILABILIR_FIILLER);
  cevaplandi = false;
  // Örnek cümledeki ön eki boşlukla değiştir (sondaki "auf." → "____.")
  const desen = new RegExp(`\\s${mevcut.onek}([.?!])$`);
  const cumle = mevcut.ornekDe.replace(desen, " ____$1");
  document.getElementById("q-cumle").textContent = cumle;
  document.getElementById("q-ipucu").textContent = mevcut.ornekTr;

  // 1 doğru + 3 yanlış seçenek
  const digerleri = onekler.filter(o => o !== mevcut.onek && o !== "kennen")
    .sort(() => Math.random() - 0.5).slice(0, 3);
  const secenekler = [mevcut.onek, ...digerleri].sort(() => Math.random() - 0.5);
  document.getElementById("q-secenekler").innerHTML = secenekler
    .map(o => `<button class="filter-btn" style="font-size:1.1rem;padding:10px 22px" data-cevap="${o}">${o}</button>`).join("");

  const sonuc = document.getElementById("q-sonuc");
  sonuc.textContent = "";
  sonuc.className = "feedback";
}

document.getElementById("q-secenekler").addEventListener("click", e => {
  const btn = e.target.closest("[data-cevap]");
  if (!btn || cevaplandi) return;
  cevaplandi = true;
  toplam++;
  const sonuc = document.getElementById("q-sonuc");
  if (btn.dataset.cevap === mevcut.onek) {
    dogru++;
    btn.classList.add("active");
    sonuc.textContent = `✅ Doğru! ${mevcut.ornekDe}  (${mevcut.onek + mevcut.kok} = ${mevcut.anlam})`;
    sonuc.className = "feedback ok";
  } else {
    sonuc.textContent = `❌ Doğrusu: ${mevcut.ornekDe}  (${mevcut.onek + mevcut.kok} = ${mevcut.anlam})`;
    sonuc.className = "feedback bad";
  }
  document.getElementById("q-skor").textContent = `Doğru: ${dogru} / ${toplam}`;
});

document.getElementById("q-sonraki").addEventListener("click", yeniSoru);

listeyiGoster();
yeniSoru();
