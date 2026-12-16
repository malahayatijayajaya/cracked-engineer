# Matematika AI (Aljabar Linear, Kalkulus, Probabilitas) & Persiapan Data (`ai-math-and-data-foundations`)

- **ID Topik:** `ai-math-and-data-foundations` | **Domain:** `11-ai-engineering` | **Tier:** Core (Jembatan Tier 2 -> AI)
- **Prasyarat:** `cs-math-discrete-probability`, `devops-shell-data-automation`

---

## 1. Tujuan Belajar

1. **Intuisi Aljabar Linear:** Memahami vektor (*array* angka), matriks (*tabel 2D* angka), *dot product*, dan *cosine similarity* sebagai fondasi pencarian makna (*embeddings*).
2. **Intuisi Kalkulus & Optimasi:** Memahami turunan (*slope* / kemiringan kurva), *chain rule*, dan *gradient descent* agar cara model belajar tidak terasa seperti sihir.
3. **Statistika & Kebersihan Data:** Menyiapkan dataset dengan aman (menangani nilai kosong, skala fitur, dan mencegah *data leakage*).

---

## 2. Peta Konsep Inti (Dari Kode ke Matematika)

1. **Vektor & *Cosine Similarity*:** Di kode, profil minat pengguna `[0.9, 0.1, 0.8]` adalah sebuah **vektor**. Dua vektor yang arahnya mirip menghasilkan nilai *cosine similarity* mendekati `1.0`—itulah cara mesin pencari vektor RAG menemukan dokumen yang relevan maknanya.
2. **Turunan & *Gradient Descent*:** Bayangkan menuruni lembah berkabut untuk mencari titik terendah (*error* paling kecil). **Turunan** memberi tahu arah kemiringan tanah di kakimu saat ini; **learning rate** menentukan seberapa lebar langkah kakimu agar tidak terpeleset melewati lembah.
3. **Aturan Anti *Data Leakage*:** Jangan pernah menghitung rata-rata atau normalisasi menggunakan seluruh dataset sebelum memisah `train` dan `test`—data ujian tidak boleh "mengintip" ke proses latihan.

---

## 3. Sumber & Lisensi

- *Matematika ML dari nol:* `jonkrohn/ML-foundations` (`MIT`) & `ossu/precollege-math` (`MIT`).
- *Statistika & persiapan data:* `microsoft/data-science-for-beginners` (`MIT`).
- *Bacaan lanjutan di repo:* [Perpustakaan AI Engineer](../../docs/curriculum/ai-engineer/README.md); sintesis oleh Engineering Academy (`MIT`).
