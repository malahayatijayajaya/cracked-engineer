# Linux, Terminal (Command Line), Git & GitHub Workflow

- **ID Topik:** `devops-linux-cli-git` | **Domain:** `09-devops` | **Tier:** Foundational (Tier 1)
- **Prasyarat:** Tidak ada (Pintu masuk wajib)

---

## 1. Tujuan Belajar

1. **Paham Konsep:** Tidak takut melihat layar hitam terminal; mengerti cara berpindah folder, melihat isi file, dan cara kerja *exit code* (`0` = sukses).
2. **Praktik Git Aman:** Memakai Git sebagai **mesin waktu** (*commit* teratur, bikin *branch* untuk fitur baru, `git status` sebelum bertindak).
3. **Kebiasaan Aman:** Tahu hal yang dilarang keras (*jangan commit file `.env` berisi password*, jangan `chmod 777`, jangan jalankan perintah reset destruktif tanpa paham).

---

## 2. Perintah Terminal Harian yang Cukup Kamu Hafal Dulu

| Tujuan | Linux / macOS / Git Bash | Windows PowerShell |
| :--- | :--- | :--- |
| Lihat posisi folder sekarang | `pwd` | `Get-Location` (`pwd`) |
| Lihat daftar file dalam folder | `ls -la` | `Get-ChildItem -Force` (`ls`) |
| Pindah folder | `cd nama-folder` | `cd nama-folder` |
| Cek status perubahan Git | `git status` | `git status` |
| Simpan perubahan (*save point*) | `git add .` lalu `git commit -m "pesan"` | Sama (`git add .; git commit -m "pesan"`) |

---

## 3. Analogi Git: Save Point & Dunia Paralel

- **Repository (Repo):** Folder proyek yang diawasi oleh Git.
- **Commit:** Tombol *Save Game* permanen lengkap dengan catatan kenapa kamu mengubahnya.
- **Branch (`feature/...`):** Dunia paralel aman untuk bereksperimen tanpa merusak cabang utama (`main`) yang sudah stabil.
- **Graceful Exit (`SIGTERM`):** Di Linux/server, ketika program dimatikan rapi, ia diberi sinyal `SIGTERM` agar sempat menyelesaikan penyimpanan data sebelum benar-benar berhenti—seperti kasir menyelesaikan struk terakhir sebelum menutup toko!

---

## 4. Sumber & Lisensi

- *Rujukan CLI & Git:* `coding-interview-university` (`CC-BY-SA-4.0`) & `skills-for-antigravity` (`Apache-2.0`).
- *Panduan ramah pemula:* Engineering Academy (`MIT`).
