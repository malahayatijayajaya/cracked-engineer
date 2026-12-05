# Struktur Data Linear: Array, Linked List, Stack & Queue

- **ID Topik:** `cs-data-structures-linear` | **Domain:** `01-computer-science` | **Tier:** Core (Tier 2)
- **Prasyarat:** `prog-language-data-structures`, `cs-architecture-memory-basics`, `cs-algorithm-analysis-big-o`

---

## 1. Tujuan Belajar

1. **Paham & Implementasi:** Membangun sendiri *Dynamic Array*, *Linked List*, dan *Circular Queue* (*Ring Buffer*) tanpa memanggil library bawaan.
2. **Analisis Memori:** Mengerti kenapa `Array` berurutan di memori hampir selalu lebih cepat saat iterasi dibanding `Linked List`.
3. **Aplikasi Sistem:** Memakai *bounded ring queue* untuk mencegah server kehabisan RAM saat antrean membludak (*backpressure*).

---

## 2. Perbandingan Mudah Dipahami

| Struktur | Analogi | Kelebihan | Kelemahan |
| :--- | :--- | :--- | :--- |
| **Dynamic Array** | Deretan kursi bioskop bernomor | Baca kursi ke-5 instan $O(1)$; ramah CPU Cache | Menyisip di tengah harus menggeser orang lain $O(n)$ |
| **Linked List** | Rantai gerbong kereta (tiap gerbong menunjuk berikutnya) | Sambung/putus ujung depan instan $O(1)$ | Mau ke gerbong 50 harus jalan dari gerbong 1 $O(n)$; boros pointer |
| **Stack (LIFO)** | Tumpukan piring (terakhir masuk, pertama keluar) | Cocok untuk fitur *Undo*, melacak *function call* | Hanya akses bagian paling atas |
| **Queue (FIFO)** | Antrean kasir (pertama datang, pertama dilayani) | Adil untuk antrean job email / worker | Pakai **Ring Buffer** agar `dequeue` tetap $O(1)$ tanpa geser array |

---

## 3. Contoh Implementasi: Ring Buffer Queue $O(1)$ (JavaScript)

```js
export class RingQueue {
  #buf;
  #head = 0;
  #tail = 0;
  #size = 0;

  constructor(kapasitas) {
    this.#buf = new Array(kapasitas);
  }

  enqueue(nilai) {
    if (this.#size === this.#buf.length) throw new Error("Antrean penuh (backpressure)");
    this.#buf[this.#tail] = nilai;
    this.#tail = (this.#tail + 1) % this.#buf.length; // melingkar kembali ke index 0
    this.#size += 1;
  }

  dequeue() {
    if (this.#size === 0) return undefined;
    const item = this.#buf[this.#head];
    this.#buf[this.#head] = undefined;
    this.#head = (this.#head + 1) % this.#buf.length;
    this.#size -= 1;
    return item;
  }
}
```

---

## 4. Sumber & Lisensi

- *Spesifikasi operasi:* `coding-interview-university` (`CC-BY-SA-4.0`) & `trekhleb/javascript-algorithms` (`MIT`).
- *Analogi & ring buffer:* Engineering Academy (`MIT`).
