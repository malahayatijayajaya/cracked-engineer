# Shell Scripting, Format Data (`JSON`/`YAML`/`CSV`) & Regex (`devops-shell-data-automation`)

- **ID Topik:** `devops-shell-data-automation` | **Domain:** `09-devops` | **Tier:** Core (Tier 1–2 Jembatan)
- **Prasyarat:** `devops-linux-cli-git`, `prog-fundamentals-core`

---

## 1. Tujuan Belajar

1. **Otomasi Terminal:** Memahami *pipe* (`|`), *exit code* (`0` = sukses, bukan `0` = gagal), variabel lingkungan (`.env`), dan izin akses file (`chmod`).
2. **Pilih Format Data yang Tepat:** Tahu kapan memakai `JSON`, `YAML`, `CSV`, atau `.env` tanpa salah kaprah.
3. **Regex Tanpa Jebakan:** Memakai *Regular Expression* untuk mencocokkan pola sederhana (kode pos, format ID) tanpa terjebak *catastrophic backtracking* (ReDoS).

---

## 2. Kapan Memakai `JSON`, `YAML`, `CSV`, atau `.env`?

| Format | Cocok Untuk | Jebakan Umum |
| :--- | :--- | :--- |
| **`JSON`** | Pertukaran data API & `package.json` | Tidak mendukung komentar (`//`); koma berlebih (*trailing comma*) langsung error. |
| **`YAML`** | File config (`CI/CD`, Docker Compose, kurikulum) | Sensitif spasi/indentasi; tab (`\t`) bikin parser gagal! |
| **`CSV`** | Tabel ekspor-impor seperti Excel | Koma di dalam teks (misal `"Rp 10,000"`) butuh tanda kutip dan parser resmi, jangan `split(",")` manual! |
| **`.env`** | Rahasia lokal (`DATABASE_URL`, `API_KEY`) | **Dilarang keras** di-commit ke Git; simpan contohnya saja di `.env.example`. |

---

## 3. Prinsip Dasar *Shell Pipe* & *Regex* Aman

- **Filosofi Pipe (`|`):** Sambungkan alat kecil satu ke yang lain—output program kiri menjadi input program kanan (contoh: cari kata `"ERROR"` di log lalu hitung jumlah barisnya).
- **Kapan Tidak Pakai Regex:** Jangan pernah memakai Regex untuk mem-parsing HTML atau JSON bersarang; gunakan parser resmi (`JSON.parse`, `DOMParser`).
- **Hindari `chmod 777`:** Memberi izin baca-tulis-eksekusi ke semua orang di server membuka celah keamanan; berikan izin secukupnya saja (*least privilege*).

---

## 4. Sumber & Lisensi

- *Pola shell & keamanan secret:* `skills-for-antigravity` (`Apache-2.0`) & `briiirussell/cybersecurity-skills` (`MIT`).
- *Acuan bacaan tambahan:* MIT Missing Semester (`CC-BY-NC-SA-4.0`, `Reference Only`); sintesis oleh Engineering Academy (`MIT`).
