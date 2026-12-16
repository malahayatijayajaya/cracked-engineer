# Classical Machine Learning, Bias-Variance & Evaluasi Model (`ai-classical-ml-and-evaluation`)

- **ID Topik:** `ai-classical-ml-and-evaluation` | **Domain:** `11-ai-engineering` | **Tier:** Intermediate
- **Prasyarat:** `ai-math-and-data-foundations`, `prog-language-data-structures`

---

## 1. Tujuan Belajar

1. **Memilih Alat yang Tepat:** Tahu kapan masalah cukup diselesaikan oleh kode `if/else`, kapan butuh *Classical ML* (tabel/angka), dan kapan baru butuh *Deep Learning/LLM*.
2. **Bias-Variance Trade-off:** Mendiagnosis apakah model terlalu kaku (*underfitting*) atau terlalu menghafal data latihan (*overfitting*).
3. **Evaluasi Jujur:** Membaca *Confusion Matrix*, *Precision*, *Recall*, *F1*, dan *RMSE*—bukan tertipu angka *accuracy* palsu.

---

## 2. Aturan Emas AI Engineer: Baseline Sederhana Dulu

Sebelum memanggil LLM mahal untuk mengklasifikasi teks atau memprediksi churn pelanggan, uji dulu baseline ringan. Model klasik seperti *Logistic Regression* atau *Random Forest* berjalan dalam hitungan milidetik, deterministik, murah, dan mudah diaudit. Kemampuan membaca metrik *Precision vs Recall* di sini adalah bekal langsung saat nanti kamu mengevaluasi sistem RAG dan *guardrail* LLM.

---

## 3. Sumber & Lisensi

- *Kurikulum inti:* `microsoft/ML-For-Beginners` (`MIT`).
- *Pendalaman universitas & paper:* Stanford `CS229` & Leo Breiman (*Random Forests*, `2001`) di [Perpustakaan AI Engineer](../../docs/curriculum/ai-engineer/README.md); sintesis oleh Engineering Academy (`MIT`).
