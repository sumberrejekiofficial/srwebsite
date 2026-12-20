// ===== Pengaturan (ubah di sini) =====
var WA_ADMIN = "6281333877377";
var ARMADA = [["Avanza", "5 seat"], ["Innova", "7 seat"], ["Hiace", "14 seat"], ["Elf", "15 seat"], ["Medium Bus", "33/35 seat"], ["Big Bus", "50/60 seat"]];
// Nama file foto armada: images/armada/avanza.jpg, innova.jpg, hiace.jpg, elf.jpg, medium-bus.jpg, big-bus.jpg
// Foto galeri: images/galeri/<kategori>/1.jpg, 2.jpg, 3.jpg ... (maksimal MAKS_FOTO per kategori)
var KATEGORI = [
  ["charter", "Charter"], ["travel", "Travel"], ["paket-kilat", "Paket Kilat"],
  ["wisata", "Wisata"], ["tiket", "Tiket"],
  ["tempo-dulu", "Tempo Dulu"], ["lain-lain", "Lain-lain"]
];
var MAKS_FOTO = 12;
var LANGKAH = 8; // jumlah foto yang dibuka setiap kali tombol "Lihat foto lainnya" ditekan
var CONTOH = {
  "": "Tulis kebutuhan Anda, misalnya tujuan, tanggal, dan jumlah penumpang",
  "Charter": "Contoh: elf acara pernikahan berangkat 25 Desember",
  "Travel": "Contoh: Trenggalek–Surabaya berangkat besok pagi apa ada?",
  "Paket Kilat": "Contoh: kirim paket dari Trenggalek ke Surabaya, berat sekitar 5 kg berapa?",
  "Wisata": "Contoh: sewa bus ke Bali",
  "Tiket": "Contoh: tiket pesawat Surabaya–Balikpapan apa ada?"
};

function $(s) { return document.querySelector(s); }

// ===== Menu HP =====
var burger = $(".burger"), menu = $("#menu");
burger.addEventListener("click", function () {
  var open = menu.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
});
menu.addEventListener("click", function (e) {
  if (e.target.tagName === "A") { menu.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); }
});

// ===== Armada =====
$("#fleet").innerHTML = ARMADA.map(function (a) {
  var n = a[0], f = n.toLowerCase().replace(/ /g, "-");
  return '<div class="unit"><div class="ph">' + n.charAt(0) +
    '<img src="images/armada/' + f + '.jpg" alt="' + n + '" loading="lazy" onerror="this.remove()"></div><span>' + n + ' <small>(' + a[1] + ')</small></span></div>';
}).join("");

// ===== Galeri =====
var gallery = $("#gallery"), tabs = $("#tabs"), empty = $("#empty"), more = $("#more"), aktif = "semua", tampil = LANGKAH;
function refreshEmpty() {
  var cocok = 0;
  gallery.querySelectorAll("img").forEach(function (im) {
    var ok = aktif === "semua" || im.dataset.k === aktif;
    if (ok) cocok++;
    im.hidden = !(ok && cocok <= tampil);
  });
  empty.hidden = cocok > 0;
  more.hidden = cocok <= tampil;
}
KATEGORI.forEach(function (k) {
  for (var i = 1; i <= MAKS_FOTO; i++) {
    var im = new Image();
    im.src = "images/galeri/" + k[0] + "/" + i + ".jpg";
    im.alt = "Foto pelayanan " + k[1];
    im.loading = "lazy";
    im.dataset.k = k[0];
    im.onerror = function () { this.remove(); refreshEmpty(); };
    gallery.appendChild(im);
  }
});
refreshEmpty();
tabs.innerHTML = [["semua", "Semua"]].concat(KATEGORI).map(function (k) {
  return '<button role="tab" data-k="' + k[0] + '" aria-selected="' + (k[0] === aktif) + '">' + k[1] + "</button>";
}).join("");
tabs.addEventListener("click", function (e) {
  var b = e.target.closest("button"); if (!b) return;
  aktif = b.dataset.k; tampil = LANGKAH;
  tabs.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-selected", x === b); });
  refreshEmpty();
});
more.addEventListener("click", function () { tampil += LANGKAH; refreshEmpty(); });
var lb = $("#lb");
gallery.addEventListener("click", function (e) {
  if (e.target.tagName !== "IMG") return;
  lb.querySelector("img").src = e.target.src; lb.querySelector("img").alt = e.target.alt; lb.showModal();
});
lb.addEventListener("click", function () { lb.close(); });

// ===== Formulir ke WhatsApp =====
var pilih = $("#layanan-pilih"), catatan = $("#catatan");
function setContoh() { catatan.placeholder = CONTOH[pilih.value] || CONTOH[""]; }
pilih.addEventListener("change", setContoh);
setContoh();
document.querySelectorAll("[data-layanan]").forEach(function (a) {
  a.addEventListener("click", function () { pilih.value = a.dataset.layanan; setContoh(); });
});
$("#form").addEventListener("submit", function (e) {
  e.preventDefault();
  var nama = $("#nama").value.trim(), err = $("#err");
  if (!nama || !pilih.value) {
    err.textContent = !nama ? "Isi nama lengkap Anda." : "Pilih jenis layanan.";
    err.hidden = false; return;
  }
  err.hidden = true;
  var teks = "Halo admin SR, saya ingin info lebih lanjut.\n\nNama: " + nama + "\nLayanan: " + pilih.value;
  var c = catatan.value.trim();
  if (c) teks += "\nCatatan: " + c;
  window.open("https://wa.me/" + WA_ADMIN + "?text=" + encodeURIComponent(teks), "_blank", "noopener");
});

// ===== Testimoni: simpan foto di images/testimoni/1.jpg, 2.jpg, ... (maksimal 20) =====
var testi = $("#testi"), tEmpty = $("#testi-empty");
function refreshTesti() { tEmpty.hidden = !!testi.querySelector("img"); }
for (var t = 1; t <= 20; t++) {
  var ti = new Image();
  ti.src = "images/testimoni/" + t + ".jpg";
  ti.alt = "Testimoni pelanggan";
  ti.loading = "lazy";
  ti.onerror = function () { this.remove(); refreshTesti(); };
  ti.onload = refreshTesti;
  testi.appendChild(ti);
}
testi.addEventListener("click", function (e) {
  if (e.target.tagName !== "IMG") return;
  lb.querySelector("img").src = e.target.src; lb.querySelector("img").alt = e.target.alt; lb.showModal();
});
