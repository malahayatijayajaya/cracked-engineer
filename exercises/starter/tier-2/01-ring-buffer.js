/**
 * Tier 2 Guided Starter — Ring Buffer (Circular Queue) O(1)
 *
 * Kenapa tidak pakai Array.shift()?
 * Pada array biasa, .shift() menggeser seluruh elemen sehingga memakan waktu O(n).
 * Ring buffer memakai array berukuran tetap + indeks memutar (head & tail) agar
 * enqueue dan dequeue sama-sama berjalan dalam O(1) tanpa alokasi ulang memori.
 *
 * Cara pakai:
 * 1. Jalankan tes: node --test exercises/starter/tier-2/01-ring-buffer.test.js
 * 2. Lengkapi method enqueue() dan dequeue() sampai seluruh tes hijau!
 */

export class RingQueue {
  /**
   * Langkah 1 (Contoh lulus): validasi kapasitas & inisialisasi slot tetap.
   * @param {number} kapasitas
   */
  constructor(kapasitas) {
    if (!Number.isInteger(kapasitas) || kapasitas < 1) {
      throw new RangeError("Kapasitas harus integer >= 1");
    }
    this.capacity = kapasitas;
    this.buffer = new Array(kapasitas);
    this.head = 0;
    this.tail = 0;
    this.count = 0;
  }

  get size() {
    return this.count;
  }

  isEmpty() {
    return this.count === 0;
  }

  isFull() {
    return this.count === this.capacity;
  }

  /**
   * Langkah 2 (Kerjakan): masukkan nilai baru ke posisi tail dalam O(1).
   * Aturan:
   * - Jika queue penuh (isFull()), lempar Error("Queue penuh").
   * - Simpan nilai di buffer[tail], putar tail dengan (tail + 1) % capacity, naikkan count.
   * - Kembalikan jumlah elemen saat ini (this.count).
   */
  enqueue(nilai) {
    // TODO: Implementasikan operasi enqueue O(1) dengan indeks memutar
    void nilai;
    throw new Error("Belum dikerjakan");
  }

  /**
   * Langkah 3 (Kerjakan): keluarkan elemen paling depan di head dalam O(1).
   * Aturan:
   * - Jika queue kosong (isEmpty()), kembalikan undefined.
   * - Ambil nilai dari buffer[head], kosongkan slot buffer[head] = undefined agar GC bersih.
   * - Putar head dengan (head + 1) % capacity, turunkan count, lalu kembalikan nilainya.
   */
  dequeue() {
    // TODO: Implementasikan operasi dequeue O(1) tanpa Array.shift()
    throw new Error("Belum dikerjakan");
  }
}
