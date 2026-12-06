# Rapor Kompetensi & Jadwal Ujian (`COMPETENCY-SCORECARD.md`)

> File khusus penilaian kemampuan berdasarkan 5 metrik yang disepakati, selaras dengan model `Stage A–F` di [learning-experience-design.md](file:///c:/Engineering%20Academy/docs/learning-methodology/learning-experience-design.md). Peta materi & checklist kurikulum tersimpan di `my-learning/MEMORY.md`.

- **Nama Pelajar:** `{{NAMA_PELAJAR}}`
- **Mode Jalur:** `{{MODE_JALUR}}`

---

## 1. Rubrik, Rumus Nilai Rapor & Standar Kelulusan (`KKM 77`)

### A. Rumus Nilai Praktik (`M1–M5`) & Nilai Rapor Akhir

1. **Skor Praktik & Proyek (`M1–M5`, skala 0–100):**
$$\text{Skor Praktik} = (0.25 \cdot M_1 + 0.25 \cdot M_2 + 0.20 \cdot M_3 + 0.15 \cdot M_4 + 0.15 \cdot M_5) \times 20$$

2. **Nilai Rapor Akhir Modul / UAS (`0–100`):**
$$\text{Nilai Rapor} = 0.30 \cdot \text{Pilihan Ganda} + 0.30 \cdot \text{Essay} + 0.40 \cdot \text{Project (M1–M5)}$$

*(Untuk sesi **UTS Mini**, nilai dihitung langsung dari jumlah jawaban benar Pilihan Ganda: $(\text{Benar} / \text{Total Soal}) \times 100$.)*

| Kode | Metrik | Bobot | Skala 1 (Awal) | Skala 3 (Cukup) | Skala 5 (Mandiri) |
| :--- | :--- | :---: | :--- | :--- | :--- |
| `M1` | **Pemahaman Konsep** *(Stage A)* | `25%` | Masih hafalan / bingung saat ditanya "kenapa" | Paham inti konsep tapi contoh masih terbatas | Bisa menjelaskan konsep & analogi dengan bahasa sendiri tanpa catatan |
| `M2` | **Kemandirian Coding** *(Stage B–C)* | `25%` | Butuh arahan hampir di tiap baris kode | Butuh 1–2 hint ringan untuk menyusun alur | Menulis fungsi & struktur alur sendiri dari deskripsi kebutuhan |
| `M3` | **Ketelitian & Edge Case** *(Stage C)* | `20%` | Hanya menangani kasus normal (*happy path*) | Menangani sebagian error, masih ada kasus terlewat | Mengantisipasi input kosong, tipe salah, batas angka, & seluruh test hijau |
| `M4` | **Kemampuan Debugging** *(Stage D)* | `15%` | Bingung saat melihat pesan error merah | Bisa membaca lokasi error dengan sedikit panduan | Mampu melacak nilai variabel & memperbaiki bug sendiri secara sistematis |
| `M5` | **Retensi & Ujian** *(Stage E–F)* | `15%` | Lupa inti materi saat ditanya ulang | Ingat konsep utama dengan pancingan kecil | Lolos kuis *zero-hint*, mini-project, & *recall* hari berikutnya |

- **Standar Kelulusan Modul & Ujian (`[x]` di `MEMORY.md`):** Nilai Rapor minimal **`77 / 100`**, tidak ada metrik `M1–M5` di bawah **`3.5`**, dan tidak ada komponen ujian (PG / Essay / Project) di bawah **`70`**.
- **Predikat Rapor:** `90–100` = `A` *(Sangat Baik)* | `83–89` = `B+` *(Baik Sekali)* | `77–82` = `B` *(Lulus Standar)* | `< 77` = `Remedial`.
- **Aturan Remedial Cerdas:** Nilai `< 77` (atau ada metrik `< 3.5`) masuk **Remedial** — wajib menuntaskan *micro-drill* spesifik di bagian yang lemah dan mengerjakan **soal variasi baru** hingga nilai rapor tembus `>= 77`.

---

## 2. Rekap Nilai Rapor per Modul

| Tier | Modul (`topic_id`) | Project / Lab | PG (`30%`) | Essay (`30%`) | Project `M1–M5` (`40%`) | Nilai Rapor | Predikat | Status & Rekomendasi Otomatis |
| :---: | :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| `1` | `{{TOPIK_AKTIF}}` | `{{PROJECT_AKTIF}}` | `-` | `-` | `-` | `-` | `-` | `Stage A (Mulai)` — Menunggu UTS PG, Essay & Project |

---

## 3. Rekap UTS (Pilihan Ganda), Mini-Project & UAS Berkala

Aturan evaluasi 3 lapis:
- **Harian (Tiap 2–3 Sub-Materi):** *Flashcard Kilat* (pengingat konsep aktif, tanpa penalti nilai).
- **UTS Mini (Tiap 1–2 Modul):** **Kuis Pilihan Ganda (`5–8` soal)** mencakup konsep, tebak output, & *Error Detective* (audit bug tersembunyi).
- **UAS Blok / Tier:** **Pilihan Ganda (`30%`) + Essay (`30%`) + Project Mandiri (`40%`)** termasuk skenario campuran lintas topik (*interleaved*), KKM **`77 / 100`**.

| Milestone | Cakupan Modul | Jenis Evaluasi | PG | Essay | Project | Nilai Rapor | Status |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **UTS 1** | Modul 1–2 (`prog-systematic-thinking`, `prog-fundamentals-core`) | Pilihan Ganda (`5–8` soal + *Error Detective*) | `-` | `-` | `-` | `-` | `Planned` |
| **Mini-Project 1 / UAS Blok 1** | Modul 1–3 (`prog-systematic-thinking`, `prog-fundamentals-core`, `prog-ai-assisted-engineering`) | PG + Essay + CLI Kalkulator/Konverter + IPO & Unit Test | `-` | `-` | `-` | `-` | `Planned` |
| **UTS 2** | Modul 4–5 (`devops-linux-cli-git`, `prog-oop-fp-modules`) | Pilihan Ganda (`5–8` soal + *Error Detective*) | `-` | `-` | `-` | `-` | `Planned` |
| **Mini-Project 2** | Modul 4–6 (`devops-linux-cli-git`, `prog-oop-fp-modules`, `prog-language-data-structures`) | PG + Essay + CLI Pengelola Data Modular + Git | `-` | `-` | `-` | `-` | `Planned` |
| **Mini-Project 3** | Modul 7–10 (`prog-async-concurrency-patterns`, `fe-html-css-layout`, `fe-dom-browser-js`, `testing-fundamentals-unit`) | PG + Essay + Web Interaktif Tanpa Framework + Fetch Async & Unit Test | `-` | `-` | `-` | `-` | `Planned` |
| **UAS Tier 1** | Seluruh fondasi Tier 1 | [Evaluasi Tier 1](file:///c:/Engineering%20Academy/assessments/tier-1-assessment.md) & [Proyek Tier 1](file:///c:/Engineering%20Academy/projects/tier-1-foundations-cli-and-layout.md) (PG + Essay + Capstone) | `-` | `-` | `-` | `-` | `Planned` |
| **Mini-Project 4** | Modul 11–14 (`devops-shell-data-automation`, `cs-math`, `cs-architecture`, `cs-big-o`) | PG + Essay + Parser Log CLI & Benchmark Big-O | `-` | `-` | `-` | `-` | `Planned` |
| **Mini-Project 5** | Modul 15–17 (`cs-linear`, `cs-hash-tables`, `cs-trees`) | PG + Essay + Mesin Autocomplete (Trie) & Custom Hash Map | `-` | `-` | `-` | `-` | `Planned` |
| **Mini-Project 6** | Modul 18–20 (`cs-algorithms`, `cs-os-concurrency`, `cs-networking`) | PG + Essay + Simulasi Worker Queue Konkuren & Mini HTTP Client | `-` | `-` | `-` | `-` | `Planned` |
| **Mini-Project 7** | Modul 21–24 (`db-sql-design`, `db-indexing`, `db-acid`, `db-nosql-migrations`) | PG + Essay + Skema Buku Besar ACID + Rencana Migrasi | `-` | `-` | `-` | `-` | `Planned` |
| **UAS Tier 2** | Seluruh CS Core & Database Tier 2 | [Evaluasi Tier 2](file:///c:/Engineering%20Academy/assessments/tier-2-assessment.md) & [Proyek Tier 2](file:///c:/Engineering%20Academy/projects/tier-2-cs-storage-and-query-engine.md) (PG + Essay + Capstone) | `-` | `-` | `-` | `-` | `Planned` |
| **Mini-Project 8** | Modul 25–27 (`fe-react`, `fe-a11y`, `be-rest-api`) | PG + Essay + UI React Aksesibel + REST API Berlapis | `-` | `-` | `-` | `-` | `Planned` |
| **Mini-Project 9** | Modul 28–30 (`be-auth`, `be-caching`, `be-realtime-webhooks`) | PG + Essay + Layanan Auth + Rate Limiter + Webhook HMAC Receiver | `-` | `-` | `-` | `-` | `Planned` |
| **Mini-Project 10** | Modul 31–34 (`sec-threat-modeling`, `sec-owasp`, `testing-e2e`, `arch-ddd`) | PG + Essay + Audit OWASP + Refactor Modul ke Hexagonal/DDD | `-` | `-` | `-` | `-` | `Planned` |
| **UAS Tier 3** | Seluruh Full-Stack, Security & DDD Tier 3 | [Evaluasi Tier 3](file:///c:/Engineering%20Academy/assessments/tier-3-assessment.md) & [Proyek Tier 3](file:///c:/Engineering%20Academy/projects/tier-3-modular-monolith-saas-api.md) (PG + Essay + Capstone) | `-` | `-` | `-` | `-` | `Planned` |
| **Mini-Project 11** | Modul 35–37 (`cs-distributed`, `arch-event-driven`, `arch-api-contracts-ai`) | PG + Essay + Spesifikasi OpenAPI + Transactional Outbox / Port AI + Eval | `-` | `-` | `-` | `-` | `Planned` |
| **Mini-Project 12** | Modul 38–40 (`devops-containers`, `sec-incident`, `prod-sre-chaos`) | PG + Essay + Pipeline Docker + Nginx + Simulasi Insiden & Runbook SRE | `-` | `-` | `-` | `-` | `Planned` |
| **UAS Tier 4** | Seluruh Distributed, AI Systems & SRE Tier 4 | [Evaluasi Tier 4](file:///c:/Engineering%20Academy/assessments/tier-4-assessment.md) & [Proyek Tier 4](file:///c:/Engineering%20Academy/projects/tier-4-distributed-resilient-architecture.md) (PG + Essay + Capstone) | `-` | `-` | `-` | `-` | `Planned` |

---

## 4. Antrean & Log Remedial Cerdas (`Skor < 77` atau `Metrik < 3.5`)

> Format: `[Tanggal] Modul/Ujian — Skor Awal -> Akar Kelemahan -> Micro-Drill & Soal Variasi Baru -> Skor Baru -> Status`

- *(Belum ada antrean remedial aktif)*
