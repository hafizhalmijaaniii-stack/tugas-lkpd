// ==========================================
// SMART VOUCHER - MINI ISP SEKOLAH (TEFA TKJ)
// Tanpa if/else, tanpa perulangan, tanpa fungsi buatan
// ==========================================

// 1. INPUT DATA TRANSAKSI MELALUI PROMPT
let inputNama = prompt("Masukkan Nama Pelanggan (contoh:   hafizh  ):", "  hafizh  ");
let inputKelas = prompt("Masukkan Kelas Pelanggan (contoh: XI TKJ 1):", "X PPLG 2");
let nomorUrut = prompt("Masukkan Nomor Urut Transaksi (contoh: 001):", "001");
let inputVoucher = prompt("Masukkan Jenis Voucher (1 Jam / 3 Jam / 1 Hari / 7 Hari / 30 Hari):", "1 Hari");

// Konversi input angka dari string prompt() ke tipe data Number
let hargaVoucher = Number(prompt("Masukkan Harga Voucher (2000 / 5000 / 10000 / 25000 / 75000):", "10000"));
let jumlahVoucher = Number(prompt("Masukkan Jumlah Voucher yang Dibeli:", "3"));
let uangPembayaran = Number(prompt("Masukkan Uang Pembayaran (Rp):", "50000"));

// 2. MANIPULASI STRING
let namaBersih = inputNama.trim();                  // Menghapus spasi di awal & akhir
let namaKapital = namaBersih.toUpperCase();         // Mengubah nama menjadi huruf kapital
let jumlahKarakterNama = namaBersih.length;         // Menghitung panjang karakter nama bersih
let voucherHurufKecil = inputVoucher.toLowerCase(); // Mengubah jenis voucher ke huruf kecil
let kelasKapital = inputKelas.trim().toUpperCase(); // Merapikan teks kelas

// Misi Level 2: Membuat kode transaksi dari gabungan inisial nama, kelas, dan nomor urut
let inisialNama = namaKapital.slice(0, 2);
let kodeKelas = kelasKapital.replaceAll(" ", "");
let kodeTransaksi = "SV-" + inisialNama + "-" + kodeKelas + "-" + nomorUrut;

// 3. PERHITUNGAN TRANSAKSI (OPERASI ARITMATIKA)
const PERSEN_DISKON = 0.05; // 5%
const BIAYA_ADMIN = 1000;   // Rp1.000

let subtotal = hargaVoucher * jumlahVoucher;
let diskon = subtotal * PERSEN_DISKON;
let totalPembayaran = subtotal - diskon + BIAYA_ADMIN;
let uangKembalian = uangPembayaran - totalPembayaran;

// Misi Level 2: Rata-rata seluruh harga paket voucher yang tersedia
let harga1Jam = 2000;
let harga3Jam = 5000;
let harga1Hari = 10000;
let harga7Hari = 25000;
let harga30Hari = 75000;
let rataRataHargaVoucher = (harga1Jam + harga3Jam + harga1Hari + harga7Hari + harga30Hari) / 5;

// 4. TEMPLATE LITERAL RINGKASAN TRANSAKSI
let ringkasanTransaksi = `Pelanggan ${namaKapital} (${kelasKapital}) membeli ${jumlahVoucher}x paket voucher "${voucherHurufKecil}" dengan total bayar Rp${totalPembayaran.toLocaleString("id-ID")}.`;

// 5. OUTPUT KE HALAMAN HTML (DOM)
document.getElementById("kode-transaksi").textContent = kodeTransaksi;
document.getElementById("nama-pelanggan").textContent = namaKapital;
document.getElementById("panjang-nama").textContent = jumlahKarakterNama + " karakter";
document.getElementById("kelas-pelanggan").textContent = kelasKapital;
document.getElementById("jenis-voucher").textContent = voucherHurufKecil;

document.getElementById("harga-voucher").textContent = "Rp" + hargaVoucher.toLocaleString("id-ID");
document.getElementById("jumlah-voucher").textContent = jumlahVoucher + " pcs";
document.getElementById("subtotal").textContent = "Rp" + subtotal.toLocaleString("id-ID");
document.getElementById("diskon").textContent = "- Rp" + diskon.toLocaleString("id-ID");
document.getElementById("biaya-admin").textContent = "Rp" + BIAYA_ADMIN.toLocaleString("id-ID");

document.getElementById("total-bayar").textContent = "Rp" + totalPembayaran.toLocaleString("id-ID");
document.getElementById("uang-bayar").textContent = "Rp" + uangPembayaran.toLocaleString("id-ID");
document.getElementById("uang-kembalian").textContent = "Rp" + uangKembalian.toLocaleString("id-ID");
document.getElementById("ringkasan-transaksi").textContent = ringkasanTransaksi;

// 6. OUTPUT LAPORAN LENGKAP & PENGECEKAN TIPE DATA DI CONSOLE
console.log("==========================================");
console.log("     LAPORAN TRANSAKSI SMART VOUCHER      ");
console.log("==========================================");
console.log("Kode Transaksi    :", kodeTransaksi);
console.log("Nama Pelanggan    :", namaKapital);
console.log("Jumlah Karakter   :", jumlahKarakterNama, "karakter");
console.log("Kelas             :", kelasKapital);
console.log("Jenis Voucher     :", voucherHurufKecil);
console.log("------------------------------------------");
console.log("Harga Voucher     : Rp" + hargaVoucher);
console.log("Jumlah Beli       :", jumlahVoucher);
console.log("Subtotal          : Rp" + subtotal);
console.log("Diskon (5%)       : Rp" + diskon);
console.log("Biaya Admin       : Rp" + BIAYA_ADMIN);
console.log("Total Pembayaran  : Rp" + totalPembayaran);
console.log("Uang Pembayaran   : Rp" + uangPembayaran);
console.log("Uang Kembalian    : Rp" + uangKembalian);
console.log("------------------------------------------");
console.log("Rata-rata Harga Semua Paket: Rp" + rataRataHargaVoucher);
console.log("Ringkasan         :", ringkasanTransaksi);
console.log("==========================================");
console.log("PENGECEKAN TIPE DATA (typeof):");
console.log("Tipe data nama    :", typeof namaKapital);
console.log("Tipe data harga   :", typeof hargaVoucher);
console.log("Tipe data jumlah  :", typeof jumlahVoucher);
console.log("==========================================");
