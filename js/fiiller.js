// =========================================================
// Fiiller sayfası: liste, arama, filtre ve alıştırma
// =========================================================

let aktifFiltre = "hepsi";

function fiilListesiniGoster() {
  const aranan = kucult(document.getElementById("fiil-ara").value.trim());
  const sonuc = FIILLER.filter(v => {
    const turUygun = aktifFiltre === "hepsi" || v.tur === aktifFiltre;
    const aramaUygun = !aranan ||
      kucult(v.mastar).includes(aranan) ||
      kucult(v.anlam).includes(aranan) ||
      v.cekim.some(f => kucult(f).includes(aranan));
    return turUygun && aramaUygun;
  });

  document.getElementById("fiil-sayi").textContent = `${sonuc.length} fiil gösteriliyor`;
  document.getElementById("fiil-listesi").innerHTML = sonuc.length
    ? sonuc.map(fiilKarti).join("")
    : `<p class="empty">Aradığın fiil bulunamadı. 🤔</p>`;
}

document.getElementById("fiil-ara").addEventListener("input", fiilListesiniGoster);

document.querySelectorAll("[data-filtre]").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-filtre]").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    aktifFiltre = btn.dataset.filtre;
    fiilListesiniGoster();
  });
});

// ---------------- Alıştırma ----------------
let soru = null;
let dogru = 0, toplam = 0, cevaplandi = false;

// ä → ae gibi yazımları da kabul etmek için
function normallestir(s) {
  return kucult(s).trim()
    .replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss");
}

function yeniSoru() {
  const fiil = rastgele(FIILLER);
  const kisi = Math.floor(Math.random() * 6);
  soru = { fiil, kisi };
  cevaplandi = false;
  document.getElementById("q-zamir").textContent = ZAMIRLER_KISA[kisi];
  document.getElementById("q-fiil").textContent = fiil.mastar;
  document.getElementById("q-anlam").textContent = `(${fiil.anlam})`;
  const input = document.getElementById("q-cevap");
  input.value = "";
  if (toplam > 0) input.focus({ preventScroll: true });
  const sonuc = document.getElementById("q-sonuc");
  sonuc.textContent = "";
  sonuc.className = "feedback";
}

function kontrolEt() {
  if (!soru || cevaplandi) return;
  const cevap = document.getElementById("q-cevap").value;
  if (!cevap.trim()) return;
  const dogruForm = soru.fiil.cekim[soru.kisi];
  const sonuc = document.getElementById("q-sonuc");
  toplam++;
  cevaplandi = true;
  if (normallestir(cevap) === normallestir(dogruForm)) {
    dogru++;
    sonuc.textContent = `✅ Doğru! ${ZAMIRLER_KISA[soru.kisi]} ${dogruForm}`;
    sonuc.className = "feedback ok";
  } else {
    sonuc.textContent = `❌ Doğrusu: ${ZAMIRLER_KISA[soru.kisi]} ${dogruForm}`;
    sonuc.className = "feedback bad";
  }
  document.getElementById("q-skor").textContent = `Doğru: ${dogru} / ${toplam}`;
}

document.getElementById("q-kontrol").addEventListener("click", kontrolEt);
document.getElementById("q-sonraki").addEventListener("click", yeniSoru);
document.getElementById("q-cevap").addEventListener("keydown", e => {
  if (e.key === "Enter") cevaplandi ? yeniSoru() : kontrolEt();
});

fiilListesiniGoster();
yeniSoru();
