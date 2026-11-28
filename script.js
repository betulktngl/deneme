const oyunAlani = document.getElementById("oyun-alani");
const copAdam = document.getElementById("cop-adam");
const skorEl = document.getElementById("skor");
const sonSkorEl = document.getElementById("son-skor");
const oyunBittiPaneli = document.getElementById("oyun-bitti");
const tekrarBtn = document.getElementById("tekrar-btn");

let zipliyorMu = false;
let oyunBittiMi = false;
let skor = 0;
let zamanlayici;

function zipla() {
  if (zipliyorMu || oyunBittiMi) return;
  zipliyorMu = true;

  let yukseklik = 0;
  const yukari = setInterval(() => {
    if (yukseklik >= 125) {
      clearInterval(yukari);
      const asagi = setInterval(() => {
        if (yukseklik <= 0) {
          clearInterval(asagi);
          yukseklik = 0;
          zipliyorMu = false;
        }
        copAdam.style.bottom = yukseklik + "px";
        yukseklik -= 6;
      }, 16);
    }
    copAdam.style.bottom = yukseklik + "px";
    yukseklik += 6;
  }, 16);
}

document.addEventListener("keydown", (e) => {
  if (e.code === "Space" || e.code === "ArrowUp") {
    e.preventDefault();
    zipla();
  }
});

oyunAlani.addEventListener("click", () => {
  if (!oyunBittiMi) zipla();
});

function engelUret() {
  if (oyunBittiMi) return;

  const engel = document.createElement("div");
  engel.classList.add("engel");

  let engelX = oyunAlani.offsetWidth;
  engel.style.left = engelX + "px";
  oyunAlani.appendChild(engel);

  const hareket = setInterval(() => {
    if (oyunBittiMi) {
      clearInterval(hareket);
      return;
    }

    engelX -= 6;
    engel.style.left = engelX + "px";

    const adamRect = copAdam.getBoundingClientRect();
    const engelRect = engel.getBoundingClientRect();

    const carpti =
      adamRect.right - 8 > engelRect.left + 6 &&
      adamRect.left + 8 < engelRect.right - 6 &&
      adamRect.bottom - 4 > engelRect.top + 8;

    if (carpti) {
      oyunuBitir();
      clearInterval(hareket);
    }

    if (engelX < -30) {
      clearInterval(hareket);
      engel.remove();
      skor++;
      skorEl.textContent = skor;
    }
  }, 16);

  const sonrakiSure = Math.random() * 1200 + 1100;
  zamanlayici = setTimeout(engelUret, sonrakiSure);
}

function oyunuBitir() {
  oyunBittiMi = true;
  clearTimeout(zamanlayici);
  sonSkorEl.textContent = skor;
  oyunBittiPaneli.classList.remove("gizli");
}

tekrarBtn.addEventListener("click", () => {
  document.querySelectorAll(".engel").forEach((el) => el.remove());
  skor = 0;
  skorEl.textContent = "0";
  oyunBittiMi = false;
  zipliyorMu = false;
  copAdam.style.bottom = "0px";
  oyunBittiPaneli.classList.add("gizli");
  engelUret();
});

engelUret();