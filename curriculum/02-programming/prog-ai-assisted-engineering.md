# Prompting Efektif & Engineering dengan AI Tanpa Kehilangan Nalar (`prog-ai-assisted-engineering`)

- **ID Topik:** `prog-ai-assisted-engineering` | **Domain:** `02-programming` | **Tier:** Foundational (Tier 1)
- **Prasyarat:** `prog-systematic-thinking` (disarankan juga `prog-fundamentals-core`)

---

## 1. Tujuan Belajar

1. **Paham Konsep:** Mengerti cara kerja dasar AI/LLM (memprediksi teks berdasarkan konteks, **bukan** mesin pencari kebenaran mutlak) dan kenapa manusia wajib tetap memegang kendali.
2. **Prompting Terstruktur:** Menulis prompt yang jelas dengan kerangka **Konteks -> Tujuan -> Batasan -> Contoh -> Verifikasi**.
3. **Anti Vibe-Coding:** Membiasakan diri membaca, memahami, menguji, dan mengkritisi setiap baris kode yang dibantu AI.

---

## 2. Pilot vs Penumpang (*AI-Assisted Engineering* vs *Vibe Coding*)

| Kebiasaan | *Vibe Coding* (Berbahaya untuk Karier) | *AI-Assisted Engineering* (Standar Engineer) |
| :--- | :--- | :--- |
| **Sebelum Prompt** | Langsung minta *"Buatkan aplikasi toko online"* tanpa rencana | Pecah masalah dulu pakai [Cara Berpikir Sistematis](file:///c:/Engineering%20Academy/curriculum/02-programming/prog-systematic-thinking.md) |
| **Saat AI Menjawab** | Langsung copy-paste semua tanpa baca | Baca alur fungsi, tanya baris yang belum paham |
| **Saat Ada Bug** | Paste error bolak-balik sambil berharap AI menebak benar | Baca pesan error, cek hipotesis sendiri, minta AI berdiskusi |
| **Penentu Selesai** | *"Kelihatannya jalan di layar saya"* | Unit test hijau, edge case aman, & bisa dijelaskan ulang tanpa AI |

---

## 3. Anatomi Prompt yang Baik (Kerangka `C-G-C-O-V`)

Berdasarkan `dair-ai/Prompt-Engineering-Guide` (`MIT`), prompt yang lemah menghasilkan kode yang rapuh. Gunakan 5 bagian ini:

1. **Context (Konteks):** Bahasa, versi runtime, struktur file, dan posisi masalah saat ini.
2. **Goal (Tujuan Spesifik):** Satu tugas kecil yang jelas (*bukan seluruh aplikasi sekaligus*).
3. **Constraints (Batasan Wajib):** Apa yang **tidak boleh** dilakukan (misal: *tanpa library tambahan, jangan ubah file lain, tangani input nol/kosong*).
4. **Output Format (Bentuk Jawaban):** Apakah kamu mau langkah rencana dulu, review bug, atau hint bertahap?
5. **Verification (Cara Cek Benar):** Sertakan kasus uji atau ekspektasi output.

### Contoh Perbandingan Prompt
- **Lemah:** *"Fungsi kalkulatorku error, benerin dong."*
- **Kuat:** *"Saya sedang belajar JS (Node 24, ES Modules) di `calculator.js`. Saat menjalankan `bagi(10, 0)`, fungsi malah mengembalikan `Infinity` bukan melempar Error. Jangan beri kode jawaban penuh dulu—bantu saya temukan baris mana yang terlewat lewat 1 pertanyaan panduan."*

---

## 4. Empat Aturan Wajib Pakai Nalar (*Human-in-the-Loop*)

1. **Rencana Dulu, Baru Prompt:** Tulis dulu *Input-Process-Output* versimu sebelum bertanya ke AI.
2. **Waspada Halusinasi & Package Palsu:** AI bisa mengarang nama fungsi atau library yang tidak ada; selalu cek dokumentasi resmi dan jangan instal package asing tanpa verifikasi.
3. **Jangan Pernah Paste Rahasia:** Password, token API, dan isi `.env` **tidak boleh** dikirim ke prompt.
4. **Tes adalah Hakim Terakhir:** Kode dari AI dianggap *belum benar* sampai kamu membuktikannya lewat test otomatis dan pemeriksaan *edge case*.

---

## 5. Sumber & Lisensi

- *Teknik prompting:* `dair-ai/Prompt-Engineering-Guide` (`MIT`) & `microsoft/generative-ai-for-beginners` (`MIT`).
- *Pedagogi Sokratik:* `yugash007/edu-agent-skills` (`MIT`).
- *Prinsip kolaborasi engineering:* Addy Osmani — *Beyond Vibe Coding* (`Reference Only`); sintesis oleh Engineering Academy (`MIT`).
