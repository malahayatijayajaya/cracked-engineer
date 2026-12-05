# Analisis Algoritma & Kompleksitas Big-O

- **ID Topik:** `cs-algorithm-analysis-big-o` | **Domain:** `01-computer-science` | **Tier:** Core (Tier 2)
- **Prasyarat:** `prog-fundamentals-core`, `cs-math-discrete-probability`

---

## 1. Tujuan Belajar

1. **Paham Konsep:** Mengerti arti $O(1)$, $O(\log n)$, $O(n)$, $O(n \log n)$, dan $O(n^2)$ tanpa tersesat notasi rumit.
2. **Analisis:** Memprediksi apakah kode kita tetap cepat saat data bertambah dari `100` menjadi `1.000.000` baris.
3. **Insting Architect:** Menangkap loop bersarang $O(n^2)$ dan jebakan query DB berulang (*N+1 query*) saat review kode.

---

## 2. Analogi: Mencari Buku di Perpustakaan

Big-O tidak mengukur *detik*, melainkan **bagaimana waktu kerja membesar saat jumlah data ($n$) membengkak**:
- **$O(1)$ (Konstan):** Kamu tahu persis nomor loker—langsung buka, mau isi gedung 10 atau 10 juta loker kecepatannya sama!
- **$O(\log n)$ (Logaritmik):** Buka kamus bagi dua. Data naik `1.000x` kali lipat, langkah cuma naik `+10` kali.
- **$O(n)$ (Linear):** Cek rak buku satu per satu dari ujung kiri ke kanan. Data naik `1.000x`, waktu naik `1.000x`.
- **$O(n^2)$ (Kuadratik — BAHAYA SKALA!):** Untuk setiap tamu, kamu menyalami semua tamu lain. Data naik `1.000x`, waktu kerja meledak **`1.000.000x`**!

---

## 3. Contoh Nyata: Mengubah Kode Lemot $O(n^2)$ Jadi Kilat $O(n)$

```python
# LAMBAT: Untuk setiap user di A, Python mencari satu per satu di list B -> O(n * m)
def cari_sama_lambat(grup_a: list[int], grup_b: list[int]) -> list[int]:
    return [u for u in grup_a if u in grup_b]

# CEPAT: Masukkan grup_b ke dalam Set (pencarian O(1)) -> total hanya O(n + m)
def cari_sama_cepat(grup_a: list[int], grup_b: list[int]) -> list[int]:
    pencari = set(grup_b)
    return [u for u in grup_a if u in pencari]
```

---

## 4. Jembatan ke Dunia Software Architect

- **Database Index (`db-indexing-and-query-optimization`):** `WHERE email = ?` tanpa index memaksa DB memindai jutaan baris ($O(n)$). Dengan index B-Tree, DB menemukannya dalam $O(\log n)$.
- **Masalah N+1 di Backend (`be-caching-jobs-rate-limiting`):** Jangan pernah menaruh perintah `SELECT` database di dalam loop `for`! Ambil semua data yang dibutuhkan sekaligus dalam 1 batch query.

---

## 5. Sumber & Lisensi

- *Rujukan topik Big-O:* `coding-interview-university` (`CC-BY-SA-4.0`) & `ossu/computer-science` (`MIT`).
- *Analogi & perbaikan kode:* Engineering Academy (`MIT`).
