const display = document.getElementById("display");

let sekarang = "";    // angka yang lagi diketik
let pertama = null;   // angka pertama
let operator = null;  // operator yang dipilih

function tampil(teks) {
  display.value = teks === "" ? "0" : teks;
}

function tekanAngka(a) {
  if (a === "." && sekarang.includes(".")) return;
  if (a === "." && sekarang === "") sekarang = "0";
  sekarang += a;
  tampil(sekarang);
}

function tekanOperator(op) {
  if (sekarang === "" && pertama === null) return;

  if (sekarang !== "") {
    if (operator !== null) hitung();   // chaining: 1+2+3
    else pertama = parseFloat(sekarang);
    sekarang = "";
  }
  operator = op;
}

function hitung() {
  if (pertama === null || operator === null || sekarang === "") return;

  const kedua = parseFloat(sekarang);
  let hasil;

  switch (operator) {
    case "+": hasil = pertama + kedua; break;
    case "-": hasil = pertama - kedua; break;
    case "*": hasil = pertama * kedua; break;
    case "/":
      if (kedua === 0) {
        resetSemua();
        display.value = "Tidak bisa bagi 0";
        return;
      }
      hasil = pertama / kedua;
      break;
  }

  hasil = parseFloat(hasil.toFixed(10)); // rapikan 0.1+0.2
  pertama = hasil;
  sekarang = "";
  operator = null;
  tampil(String(hasil));
}

function hapusSatu() {
  sekarang = sekarang.slice(0, -1);
  tampil(sekarang);
}

function resetSemua() {
  sekarang = "";
  pertama = null;
  operator = null;
  tampil("");
}