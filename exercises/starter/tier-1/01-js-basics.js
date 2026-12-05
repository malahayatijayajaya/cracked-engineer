/**
 * Tier 1 Guided Starter — JavaScript Dasar
 *
 * Cara pakai:
 * 1. Baca instruksi tiap TODO di bawah.
 * 2. Jalankan tes di terminal: node --test exercises/starter/tier-1/01-js-basics.test.js
 * 3. Lengkapi fungsi sampai semua tes berubah hijau (PASS)!
 */

/**
 * Langkah 1 (Pemanasan):
 * Mengembalikan sapaan ramah, misal "Halo, Rina!".
 * Jika nama kosong atau hanya spasi, kembalikan "Halo, Teman!".
 */
export function sapaPelajar(nama) {
  // TODO: Ganti baris return di bawah dengan logika yang benar
  if (typeof nama !== "string" || nama.trim() === "") {
    return "Halo, Teman!";
  }
  return `Halo, ${nama.trim()}!`;
}

/**
 * Langkah 2 (Percabangan & Guard Clause):
 * Menghitung harga akhir setelah diskon (dalam rupiah integer).
 * Aturan:
 * - Jika harga < 0 atau diskonPersen < 0 atau diskonPersen > 100 -> lempar Error("Input tidak valid")
 * - Kembalikan harga akhir dibulatkan ke bawah (Math.floor)
 */
export function hitungHargaDiskon(harga, diskonPersen) {
  // TODO: Ubah fungsi ini agar lulus seluruh kasus tes di 01-js-basics.test.js
  void harga;
  void diskonPersen;
  throw new Error("Belum dikerjakan");
}

/**
 * Langkah 3 (Mengelompokkan Data dengan Map):
 * Diberikan array objek transaksi: [{ user: "andi", total: 10000 }, ...]
 * Kembalikan object/Map berisi total belanja per user.
 * Gunakan Map agar aman untuk semua nama kunci!
 */
export function totalBelanjaPerUser(transaksi) {
  // TODO: Implementasikan menggunakan new Map() tanpa mengubah array transaksi asli
  void transaksi;
  return new Map();
}
