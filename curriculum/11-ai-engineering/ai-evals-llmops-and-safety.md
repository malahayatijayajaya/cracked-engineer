# Automated AI Evals, Optimasi Inferensi, LLMOps & Keamanan AI (`ai-evals-llmops-and-safety`)

- **ID Topik:** `ai-evals-llmops-and-safety` | **Domain:** `11-ai-engineering` | **Tier:** Specialization
- **Prasyarat:** `ai-agents-tools-and-mcp`, `sec-appsec-owasp-db-secrets`

---

## 1. Tujuan Belajar

1. **Automated Evals sebagai Pengganti "Firasat":** Membangun *golden dataset*, asersi deterministik, dan *LLM-as-a-Judge* yang dikalibrasi agar setiap perubahan prompt/model teruji sebelum rilis.
2. **Efisiensi Biaya & Latensi:** Memahami *quantization*, *KV cache*, *semantic caching*, dan *model routing* (pakai model kecil/SLM untuk tugas ringan, model besar hanya saat perlu).
3. **Keamanan AI Produksi (`OWASP LLM Top 10`):** Menahan *indirect prompt injection*, kebocoran data sensitif, dan *excessive agency* di level arsitektur—bukan mengandalkan larangan kata di system prompt semata.

---

## 2. Mengapa Modul Ini Menentukan Kualitas AI Engineer Senior?

Siapa pun bisa membuat demo AI yang tampak pintar dalam 1 jam. Yang membedakan AI Engineer siap produksi adalah kemampuannya membuktikan secara kuantitatif bahwa sistemnya akurat (`evals`), cepat dan hemat (`inference/routing`), terpantau (`traces`), serta aman dari penyalahgunaan (`guardrails`).

---

## 3. Sumber & Lisensi

- *Standar keamanan & efisiensi:* `OWASP Top 10 for LLM & GenAI` (`CC-BY-SA-4.0`), `microsoft/edgeai-for-beginners` (`MIT`), `microsoft/ai-agents-for-beginners` (`MIT`).
- *Paper & kursus lanjutan di arsip:* *RAGAS*, *vLLM/PagedAttention*, *FlashAttention*, *Speculative Decoding*, & Stanford `CS336` di [Perpustakaan AI Engineer](../../docs/curriculum/ai-engineer/README.md); sintesis oleh Engineering Academy (`MIT`).
