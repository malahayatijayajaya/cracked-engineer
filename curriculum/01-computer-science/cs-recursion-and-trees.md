# Rekursi, Binary Search, Tree, BST, Heap & Trie

- **ID Topik:** `cs-recursion-and-trees` | **Domain:** `01-computer-science` | **Tier:** Core (Tier 2)
- **Prasyarat:** `cs-data-structures-linear`

---

## 1. Tujuan Belajar

1. **Paham Konsep:** Mengerti bagaimana fungsi memanggil dirinya sendiri (*recursion*) beserta kondisi berhenti (*base case*), cara kerja *Binary Search*, *Binary Tree*, *Min/Max Heap*, *Trie*, dan kenapa database memakai *B-Tree*.
2. **Implementasi:** Menulis *Binary Search*, penelusuran pohon (**DFS** & **BFS**), *Priority Queue (Heap)*, dan *Trie* autocomplete.
3. **Insting Architect:** Menghubungkan struktur pohon langsung ke **B+Tree PostgreSQL**, **DOM Browser/React**, dan **HTTP Router**.

---

## 2. Analogi & Penjelasan Inti

- **Recursion = Boneka Matryoshka:** Buka boneka besar untuk ketemu boneka lebih kecil, sampai ketemu boneka terkecil yang tak bisa dibuka lagi (*base case*). Tanpa *base case*, program meledak (`StackOverflowError`).
- **Heap (*Priority Queue*) = Antrean UGD Rumah Sakit:** Pasien paling gawat selalu dilayani lebih dulu ($O(1)$ mengintip prioritas tertinggi, $O(\log n)$ masuk/keluar antrean)—disimpan rapi dalam 1 array datar.
- **Kenapa Database Pakai B-Tree (Bukan Binary Tree Biasa)?**
  Pohon biner dengan `100 juta` data punya tinggi ~`27` tingkat (= `27` kali baca disk lambat). **B+Tree** menaruh `~500` kunci dalam satu halaman `8 KB` sehingga `125 juta` baris data muat dalam **kedalaman 3 tingkat saja**—cukup `3` kali baca!

---

## 3. Contoh Praktis: Binary Search pada Fungsi Monotonik (JavaScript)

```js
// Mencari nilai terkecil dalam rentang [lo, hi] yang memenuhi syarat(x) === true
export function cariPertamaMemenuhi(lo, hi, syarat) {
  let hasil = -1;
  while (lo <= hi) {
    const mid = lo + ((hi - lo) >> 1); // aman dari integer overflow
    if (syarat(mid)) {
      hasil = mid;
      hi = mid - 1; // coba cari angka lebih kecil lagi di kiri
    } else {
      lo = mid + 1;
    }
  }
  return hasil;
}
```

---

## 4. Jembatan ke Dunia Software Architect

- **PostgreSQL (`db-indexing-and-query-optimization`):** B-Tree membuat pencarian dan pengurutan (`ORDER BY`, `BETWEEN`) tetap kilat pada puluhan juta baris.
- **Frontend (`fe-dom-browser-js` & `fe-react-nextjs-state`):** Elemen HTML di browser dan Virtual DOM React berbentuk **Tree** yang dijelajahi dengan DFS/BFS.
- **Backend Router (`be-http-rest-api-architecture`):** Framework HTTP modern memakai **Radix Trie** untuk mencocokkan URL rute dalam hitungan mikrodetik.

---

## 5. Sumber & Lisensi

- *Rujukan struktur:* `coding-interview-university` (`CC-BY-SA-4.0`) & `trekhleb/javascript-algorithms` (`MIT`).
- *Analogi & kode:* Engineering Academy (`MIT`).
