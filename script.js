const copAdam = document.getElementById("copAdam");
const ziplaButonu = document.getElementById("ziplaButonu");

function ziplat() {
  copAdam.classList.remove("zipliyor");
  void copAdam.offsetWidth;
  copAdam.classList.add("zipliyor");
}

ziplaButonu.addEventListener("click", ziplat);
copAdam.addEventListener("click", ziplat);