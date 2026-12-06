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

## 3. Arsitektur & Jembatan Praktis Menuju AI Engineer

1. **Arsitektur RAG & Kualitas Pencarian:** Pisahkan tahap *ingestion* (pemecahan teks/*chunking*, pembuatan *embedding*), *retrieval* (gabungan pencarian kata kunci + vektor/*hybrid search*), dan *generation*. Pahami intuisi **vektor & *cosine similarity*** di Aljabar Linear agar tidak asal memilih ukuran *chunk* atau model *embedding*.
2. **Structured Output, Tool Calling & MCP:** Paksa keluaran LLM mengikuti skema ketat (`Zod` / `Pydantic`), berikan izin minimal (*least privilege*) pada setiap *tool*, dan batasi jumlah langkah (*step budget*) agar agent tidak terjebak loop tanpa henti.
3. **Evaluasi Otomatis (*Evals*) & Optimasi Biaya:** Jangan merilis prompt baru hanya berdasarkan perasaan ("tadi dites 2 kali bagus"). Bangun dataset uji berisi kasus normal dan kasus jebakan, ukur akurasi/latensi/biaya token, lalu pasang *caching* dan *routing* model (model ringan untuk tugas sederhana, model besar untuk penalaran kompleks).
4. **Jembatan Matematika AI:** Gunakan `jonkrohn/ML-foundations` (`MIT`) dan `karpathy/nn-zero-to-hero` (`MIT`) untuk memahami vektor, matriks, limit/turunan (*gradient descent*), serta cara kerja *neural network* dari nol.

---

## 4. Sumber & Lisensi

- *Metodologi cloud-native:* `adamwiggins/12factor` (`MIT`).
- *Pola RAG, tool calling, harness, evals & keamanan AI:* `microsoft/ai-agents-for-beginners` (`MIT`), `dair-ai/Prompt-Engineering-Guide` (`MIT`), `walkinglabs/learn-harness-engineering` (`MIT`), `PaulDuvall/ai-development-patterns` (`MIT`), & `coleam00/context-engineering-intro` (`MIT`).
- *Matematika & fondasi ML menuju AI Engineer:* `jonkrohn/ML-foundations` (`MIT`), `karpathy/nn-zero-to-hero` (`MIT`), & `microsoft/ML-For-Beginners` (`MIT`).
- *Batas arsitektur:* `Sairyss/domain-driven-hexagon` (`MIT`); sintesis oleh Engineering Academy (`MIT`).
