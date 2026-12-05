# Matematika untuk Computer Science (Diskrit, Kombinatorika & Probabilitas)

- **ID Topik:** `cs-math-discrete-probability` | **Domain:** `01-computer-science` | **Tier:** Foundational (Tier 2)
- **Prasyarat:** `prog-fundamentals-core`

---

## 1. Tujuan Belajar

1. **Paham Konsep:** Mengerti kenapa logaritma ($\log_2 n$), himpunan (*sets*), kombinasi $\binom{n}{k}$, dan peluang menentukan seberapa cepat & handal sistem kita.
2. **Terapkan:** Menghitung langkah maksimal *binary search*, peluang tabrakan *hash*, dan ketersediaan layanan berantai.
3. **Analisis Architect:** Menjelaskan kenapa tabel SQL berasal dari teori himpunan dan kenapa rantai microservice memperbesar risiko gagal.

---

## 2. Analogi & Konsep Inti (Tanpa Rumus Menakutkan)

- **Logaritma ($\log_2 n$) = Tebak Angka Bagi Dua:** Bayangkan kamus tebal berisi `1.000.000` kata. Jika kamu membuka langsung dari tengah lalu membuang separuhnya berulang kali, kamu cuma butuh sekitar **20 kali buka halaman** ($\log_2 1{.}000{.}000 \approx 20$), bukan 1 juta langkah! Itulah rahasia kecepatan index database (*B-Tree*).
- **Himpunan & Relasi = Tabel Database:** Tabel di SQL sebenarnya adalah himpunan baris yang tidak menjamin urutan sampai kamu menulis `ORDER BY`. Perintah `INNER JOIN` dan `UNION` adalah irisan dan gabungan himpunan.
- **Peluang Berantai (`Availability`):** Jika satu layanan punya keandalan `99.9%` ($0.999$) dan kamu menyambungkan `10` layanan secara berurutan (harus semua hidup agar request sukses), peluang seluruh sistem hidup turun menjadi $0.999^{10} \approx 99.0\%$—hilang satu tingkat keandalan!

---

## 3. Contoh Praktis (Python)

```python
import math

def langkah_maks_cari_biner(jumlah_data: int) -> int:
    return math.ceil(math.log2(jumlah_data)) + 1

def keandalan_berantai(sla_tunggal: float, jumlah_hop: int) -> float:
    return sla_tunggal ** jumlah_hop

print("1 juta baris -> cukup ~", langkah_maks_cari_biner(1_000_000), "langkah")
print("10 hop x 99.9% ->", round(keandalan_berantai(0.999, 10) * 100, 2), "%")
```

---

## 4. Jembatan ke Dunia Software Architect

- **Database (`db-relational-sql-design`):** *Foreign key* dan normalisasi menjaga keutuhan relasi matematika antar tabel.
- **Hash & ID Unik (`cs-data-structures-hash-tables`):** Karena *Birthday Paradox*, tabrakan terjadi jauh lebih cepat dari dugaan ($50\%$ peluang tabrakan sekitar $\sqrt{M}$ item—jangan pakai ID acak terlalu pendek).

---

## 5. Sumber & Lisensi

- *Cakupan topik CS:* `coding-interview-university` (`CC-BY-SA-4.0`) & `ossu/computer-science` (`MIT`).
- *Penjelasan ramah pemula & jembatan arsitektur:* Engineering Academy (`MIT`).
