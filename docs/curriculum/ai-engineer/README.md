# Perpustakaan & Peta Bacaan AI Engineer (`164` Referensi Terverifikasi)

> Arsip kurasi permanen Engineering Academy berisi **164 sumber terverifikasi** (`98` kursus resmi, universitas, buku teks & repo open-source + `66` paper & jurnal AI/ML/LLM/Systems), disusun untuk mendampingi jalur **Software Engineer -> AI Engineer** tanpa melompati fondasi.

---

## 1. Struktur Arsip (`docs/curriculum/ai-engineer/`)

| File | Cakupan | Jumlah Terverifikasi | Lisensi & Status |
| :--- | :--- | :---: | :--- |
| [01-official-courses-and-labs.md](01-official-courses-and-labs.md) | Ekosistem Microsoft (`AI-For-Beginners`, `ML`, `Data-Science`, `GenAI`, `AI Agents`, `MCP`, `.NET`/`Java`/`JS`, `EdgeAI`, `Phi`, `AI-103`) + 33 kursus/akademi lab besar (Anthropic, OpenAI, Google, Hugging Face, DeepLearning.AI, NVIDIA, AWS, Meta) | **51** | Campuran `MIT`/`Apache-2.0` & `Reference Only` |
| [02-universities-books-and-repos.md](02-universities-books-and-repos.md) | Kursus universitas top (Stanford `CS229`, `CS224N`, `CS324`, `CS336`, `CS231n`, MIT `6.S191`, Berkeley RDI, CMU, Princeton, Full Stack LLM), buku teks terbuka, & repo open-source from-scratch/RAG/Agents/Evals | **47** | Open Courseware / `MIT` / `Apache-2.0` / `CC` |
| [03-papers-core-ml-and-llm.md](03-papers-core-ml-and-llm.md) | Paper & jurnal fondasi ML klasik, Deep Learning (*Nature*, *JMLR*, *IEEE*), *Transformer*, *Scaling Laws*, *LoRA*, *RLHF/DPO*, *Chain-of-Thought*, *DeepSeek-R1* | **32** | Open-Access (`arXiv`/`JMLR`/`PMLR`/`ACL`) & Jurnal |
| [04-papers-rag-agents-and-systems.md](04-papers-rag-agents-and-systems.md) | Paper *RAG*, *DPR*, *ColBERT*, *HyDE*, *Lost in the Middle*, *GraphRAG*, *MemGPT*, *ReAct*, *Toolformer*, *SWE-agent*, *vLLM/PagedAttention*, *FlashAttention*, *Speculative Decoding*, *RAGAS*, *OWASP LLM*, *Mechanistic Interpretability* | **34** | Open-Access (`arXiv`/`ACL`/`NeurIPS`) |

---

## 2. Kapan Harus Membaca Apa? (Peta Sesuai Tier Kurikulum)

Jangan baca semuanya sekaligus. Ikuti urutan agar fondasi **Software Engineering** dan **Ilmu AI** saling menguatkan:

1. **Tier 1 (Fondasi Berpikir & Coding):** Fokus pada [prog-ai-assisted-engineering.md](../../../curriculum/02-programming/prog-ai-assisted-engineering.md), `Prompt-Engineering-Guide`, dan bagian awal `microsoft/generative-ai-for-beginners` (konsep dasar LLM & prompting).
2. **Tier 2 (Matematika, Data & ML Dasar):** Ambil `ai-math-and-data-foundations` & `ai-classical-ml-and-evaluation` di [Domain 11 — AI Engineering](../../../curriculum/11-ai-engineering/README.md), didampingi `jonkrohn/ML-foundations`, `microsoft/Data-Science-For-Beginners`, dan `microsoft/ML-For-Beginners`.
3. **Tier 3 (Backend, DB & Deep Learning Inti):** Setelah REST API & PostgreSQL/NoSQL kuat, masuk ke `ai-deep-learning-and-transformers` dengan `karpathy/nn-zero-to-hero`, MIT `6.S191`, `raschka/LLMs-from-scratch`, serta paper kunci (*Attention Is All You Need*, *Word2Vec*, *Adam*, *Dropout*).
4. **Tier 4+ (RAG, Agents/MCP, Evals, LLMOps & Keamanan):** Masuk ke `arch-api-contracts-and-ai-apps`, `ai-rag-and-vector-retrieval`, `ai-agents-tools-and-mcp`, dan `ai-evals-llmops-and-safety`, didampingi `microsoft/ai-agents-for-beginners`, `microsoft/mcp-for-beginners`, `AI-103` path, `OWASP LLM Top 10`, serta paper sistem di `03-*` dan `04-*`.

---

## 3. Aturan Lisensi & Penggunaan

- Dokumen ini hanya menyimpan **katalog tautan terverifikasi, ringkasan metadata, dan panduan urutan belajar**.
- Sumber berstatus `Reference Only` / `Proprietary` (seperti kursus resmi web lab AI atau artikel jurnal berbayar) tidak di-clone ke dalam repositori ini ([license-compliance-report.md](../../research/license-compliance-report.md)).
