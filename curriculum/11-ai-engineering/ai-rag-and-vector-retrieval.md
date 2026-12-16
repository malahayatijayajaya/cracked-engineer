# RAG Pipelines, Vector Search, Hybrid Retrieval & Batas Konteks (`ai-rag-and-vector-retrieval`)

- **ID Topik:** `ai-rag-and-vector-retrieval` | **Domain:** `11-ai-engineering` | **Tier:** Advanced
- **Prasyarat:** `ai-deep-learning-and-transformers`, `db-nosql-search-migrations`

---

## 1. Tujuan Belajar

1. **Arsitektur Pencarian Hibrida:** Menggabungkan pencarian kata kunci (`BM25`/Full-Text) dan pencarian makna (*Vector Search* / `HNSW`) plus *Reranking*.
2. **Strategi *Chunking* & Sitasi:** Memecah dokumen tanpa memutus makna, memfilter metadata (*tenant/izin akses*), dan mewajibkan sitasi sumber.
3. **Batas Konteks (*Lost in the Middle*):** Memahami mengapa menjejalkan jutaan token ke prompt justru menurunkan akurasi di bagian tengah konteks.

---

## 2. Prinsip Debugging RAG: Pisahkan Masalah Pencarian vs Generasi

Jika jawaban RAG ngawur, **jangan langsung ubah prompt-nya!** Periksa dulu dokumen apa yang lolos di tahap *retrieval* (`top-k`). Delapan dari sepuluh bug RAG sebenarnya adalah bug *parsing/chunking/search*—model tidak bisa menjawab akurat jika bukti yang benar tidak pernah sampai ke konteksnya.

---

## 3. Sumber & Lisensi

- *Praktik RAG & konteks:* `microsoft/generative-ai-for-beginners` (`MIT`), `dair-ai/Prompt-Engineering-Guide` (`MIT`), `coleam00/context-engineering-intro` (`MIT`).
- *Paper wajib di arsip:* *RAG (2020)*, *DPR*, *ColBERT*, *HyDE*, *Lost in the Middle*, & *GraphRAG* di [Perpustakaan AI Engineer](../../docs/curriculum/ai-engineer/README.md); sintesis oleh Engineering Academy (`MIT`).
