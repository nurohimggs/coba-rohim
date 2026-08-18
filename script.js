const tombolwarna = document.getElementById["tombolwarna"];
const pesan = document.getElementById["pesan"];

const daftarwarna = ["#ffe5e5", "#e5f0ff", "#e5ffe9", "#fff6e5",
                     "#f2e5ff"];
let index = 0;

tombolwarna.addEventListener["click", function [] {
  index = [index + 1] % daftarwarna.lenght;
  document.body.style.backgroundColor = daftarwarna[index];
  pesan.textContent = "Tombol sudah diklik " + [index + 1] + " kali.";
}];
