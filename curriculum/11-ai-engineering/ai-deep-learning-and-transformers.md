# Neural Networks, Backpropagation, Embeddings & Transformer (`ai-deep-learning-and-transformers`)

- **ID Topik:** `ai-deep-learning-and-transformers` | **Domain:** `11-ai-engineering` | **Tier:** Intermediate
- **Prasyarat:** `ai-classical-ml-and-evaluation`

---

## 1. Tujuan Belajar

1. **Mekanisme Belajar Jaringan Saraf:** Mengerti *forward pass*, *loss*, dan *backpropagation* (aturan rantai kalkulus) dari nol.
2. **Anatomi LLM Modern:** Memahami *tokenization* (BPE), *embeddings*, dan mekanisme *Self-Attention* (`Query`, `Key`, `Value`) di arsitektur Transformer.
3. **Kapan Fine-Tuning vs RAG:** Membedakan tugas yang butuh pembaruan bobot model (*Fine-Tuning / LoRA*) vs tugas yang cukup diberi konteks eksternal (*RAG*).

---

## 2. Mengapa AI Engineer Harus Paham Ini?

Tanpa paham *tokenization* dan *self-attention*, kamu akan kaget kenapa LLM gagal menghitung huruf dalam sebuah kata, kenapa biaya/latensi melonjak kuadratik saat prompt makin panjang, atau kenapa model bisa berhalusinasi saat suhu (*temperature*) tinggi. Membangun mini-GPT dari nol membuat "kotak hitam" LLM berubah menjadi sistem rekayasa yang masuk akal.

---

## 3. Sumber & Lisensi

- *Dari nol:* `karpathy/nn-zero-to-hero` (`MIT`), `rasbt/LLMs-from-scratch` (`Apache-2.0`).
- *Kurikulum & buku:* `microsoft/ai-for-beginners` (`MIT`), MIT `6.S191` (`MIT`), `huggingface/llm-course` (`Apache-2.0`), & *Understanding Deep Learning* (`Reference Only`).
- *Paper wajib di arsip:* *Attention Is All You Need*, *Adam*, *Dropout*, *LoRA*, *Training language models to follow instructions* di [Perpustakaan AI Engineer](../../docs/curriculum/ai-engineer/README.md); sintesis oleh Engineering Academy (`MIT`).
