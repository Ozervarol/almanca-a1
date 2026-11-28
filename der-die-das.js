// =========================================================
// Der Die Das sayfası: kelime listesi ve artikel oyunu
// =========================================================

// ---------------- Kelime listesi ----------------
let secilenArtikel = "";

document.getElementById("k-tema").innerHTML +=
  Object.entries(TEMALAR).map(([anahtar, ad]) => `<option value="${anahtar}">${ad}</option>`).join("");

function kelimeKarti(w) {
  return `
    <div class="word-item ${w.a}">
      <div>
        <div class="word-de"><span class="article ${w.a}">${w.a}</span> ${w.k}</div>
        <div class="word-sub">${w.t}</div>
        <div class="word-sub">Çoğul: ${w.c}</div>
      </div>
      ${dinleButonu(w.a + " " + w.k + (w.c !== "–" ? ", " + w.c : ""))}
    </div>`;
}

function kelimeleriGoster() {
  const aranan = kucult(document.getElementById("k-ara").value.trim());
  const tema = document.getElementById("k-tema").value;
  const sonuc = ISIMLER.filter(w =>
    (!secilenArtikel || w.a === secilenArtikel) &&
    (!tema || w.tema === tema) &&
    (!aranan || kucult(w.k).includes(aranan) || kucult(w.t).includes(aranan))
  );

  document.getElementById("k-sayi").textContent = `${sonuc.length} kelime gösteriliyor`;

  if (!sonuc.length) {
    document.getElementById("k-liste").innerHTML = `<p class="empty">Kelime bulunamadı. 🤔</p>`;
    return;
  }

  // Temalara göre gruplayarak göster
  let html = "";
  for (const [anahtar, ad] of Object.entries(TEMALAR)) {
    const grup = sonuc.filter(w => w.tema === anahtar);
    if (!grup.length) continue;
    html += `<h3 style="margin:22px 0 10px">${ad} <span class="muted">(${grup.length})</span></h3>`;
    html += `<div class="word-grid">${grup.map(kelimeKarti).join("")}</div>`;
  }
  document.getElementById("k-liste").innerHTML = html;
}

document.getElementById("k-ara").addEventListener("input", kelimeleriGoster);
document.getElementById("k-tema").addEventListener("change", kelimeleriGoster);
document.querySelectorAll("[data-art]").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-art]").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    secilenArtikel = btn.dataset.art;
    kelimeleriGoster();
  });
});

// ---------------- Artikel oyunu ----------------
let oyunKelime = null, dogru = 0, toplam = 0, seri = 0, cevaplandi = false;
const butonlar = document.querySelectorAll("[data-artikel]");

function yeniKelime() {
  let yeni;
  do { yeni = rastgele(ISIMLER); } while (ISIMLER.length > 1 && yeni === oyunKelime);
  oyunKelime = yeni;
  cevaplandi = false;
  document.getElementById("o-kelime").textContent = "___ " + oyunKelime.k;
  document.getElementById("o-anlam").textContent = oyunKelime.t;
  document.getElementById("o-sonuc").textContent = "";
  document.getElementById("o-sonuc").className = "feedback";
  butonlar.forEach(b => (b.disabled = false));
}

butonlar.forEach(btn => {
  btn.addEventListener("click", () => {
    if (cevaplandi) return;
    cevaplandi = true;
    toplam++;
    const sonuc = document.getElementById("o-sonuc");
    const w = oyunKelime;
    document.getElementById("o-kelime").innerHTML = `<span class="article ${w.a}">${w.a}</span> ${w.k}`;
    if (btn.dataset.artikel === w.a) {
      dogru++; seri++;
      sonuc.textContent = `✅ Doğru! ${w.a} ${w.k} · Çoğul: ${w.c}`;
      sonuc.className = "feedback ok";
    } else {
      seri = 0;
      sonuc.textContent = `❌ Doğrusu: ${w.a} ${w.k} · Çoğul: ${w.c}`;
      sonuc.className = "feedback bad";
    }
    butonlar.forEach(b => { if (b.dataset.artikel !== w.a) b.disabled = true; });
    document.getElementById("o-skor").textContent = `Doğru: ${dogru} / ${toplam} · Seri: ${seri} 🔥`;
    seslendir(w.a + " " + w.k);
  });
});

document.getElementById("o-sonraki").addEventListener("click", yeniKelime);

kelimeleriGoster();
yeniKelime();
