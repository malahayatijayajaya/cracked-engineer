# Kontrak API (`OpenAPI`), Prinsip 12-Factor & Arsitektur Sistem AI Produksi (`arch-api-contracts-and-ai-apps`)

- **ID Topik:** `arch-api-contracts-and-ai-apps` | **Domain:** `06-software-architecture` | **Tier:** Advanced (Tier 3–4)
- **Prasyarat:** `arch-modular-monolith-ddd-patterns`, `prog-ai-assisted-engineering`

---

## 1. Tujuan Belajar

1. **Kontrak API Anti-Rusak:** Menggunakan spesifikasi `OpenAPI`, evolusi *backward-compatible*, dan kebijakan depresiasi agar frontend/mobile tidak tiba-tiba error.
2. **Disiplin 12-Factor App:** Menjaga aplikasi tetap *stateless*, menyimpan konfigurasi di environment, dan memperlakukan database/queue/LLM sebagai *backing service* yang bisa ditukar.
3. **Arsitektur Fitur AI Produksi:** Merancang **RAG**, *tool calling*, *structured output* (validasi schema Zod/Pydantic), *guardrails* keamanan, dan **Eval otomatis** sebelum rilis.

---

## 2. Tiga Aturan Emas Software Architect di Era AI

1. **Isolasi Penyedia AI di Balik *Port* (Hexagonal):** Jangan sebar panggilan SDK model AI langsung di puluhan controller! Bungkus di satu adapter agar bisa ditukar model/provider, diberi *timeout*, dan mudah di-mock saat tes.
2. **Evolusi Kontrak API Selalu Aditif (*Additive Only*):** Menambah field opsional baru di respons JSON aman untuk klien lama; mengganti tipe atau menghapus field wajib lewat versi baru (`/v2/`) atau masa transisi.
3. **Dokumen RAG Adalah Input Tidak Tepercaya:** Teks dari web/PDF pengguna bisa menyelipkan *indirect prompt injection*—jangan pernah izinkan output LLM langsung mengeksekusi SQL mentah atau perintah destruktif tanpa izin & validasi kode deterministik!

---

## 3. Sumber & Lisensi

- *Metodologi cloud-native:* `adamwiggins/12factor` (`MIT`).
- *Pola RAG, tool calling & evaluasi AI:* `microsoft/ai-agents-for-beginners` (`MIT`) & `dair-ai/Prompt-Engineering-Guide` (`MIT`).
- *Batas arsitektur:* `Sairyss/domain-driven-hexagon` (`MIT`); sintesis oleh Engineering Academy (`MIT`).
