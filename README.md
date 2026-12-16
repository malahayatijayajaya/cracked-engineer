# Engineering Academy

Belajar rekayasa perangkat lunak saat ini sering bikin kewalahan karena materi terpecah-pecah dan muncul kecemasan baru akibat AI. Engineering Academy dibuat untuk menemani siapa saja yang ingin belajar dengan tenang dari nol sampai mampu merancang arsitektur produksi dan sistem AI, lewat 11 domain dan 46 modul kompetensi yang disarikan dari sumber terbuka (`MIT`, `Apache-2.0`, `CC-BY-4.0`, `CC-BY-SA-4.0`, `CC0-1.0`) serta praktik industri (`Google SRE`, `Netflix`, `Stripe`, `Cloudflare`) dan [Perpustakaan AI Engineer (`164` sumber terverifikasi)](docs/curriculum/ai-engineer/README.md).

## Coding di era AI dan posisi repo ini

AI coding assistant membuat kerangka aplikasi muncul dalam hitungan detik. Banyak pemula terbantu di awal lewat *vibe coding*, namun sering panik ketika aplikasi error di produksi, perubahan kecil merusak fitur lain, atau celah keamanan terbuka tanpa tahu baris mana yang bermasalah. Wajar jika pemula takut tersisih dan developer berpengalaman khawatir nalar dasarnya ikut tumpul.

Ke depan, developer yang paling dibutuhkan adalah mereka yang sanggup mengendalikan sistem secara utuh. Skill yang wajib kamu bangun sejak awal meliputi:

- Memecah masalah kabur menjadi spesifikasi jelas dan rancangan Input, Process, Output sebelum menulis kode.
- Membaca, mengaudit, dan menelusuri bug pada kode buatan AI maupun rekan tim secara kritis.
- Memahami cara kerja memori, struktur data, jaringan, dan database untuk membaca akar pelambatan sistem.
- Membiasakan tes otomatis, pertahanan keamanan, dan keandalan produksi karena manusia tetap bertanggung jawab saat sistem tumbang di tengah malam.

Di repo ini, AI diposisikan sebagai mentor yang menjelaskan teori dan analogi lebih dulu, membedah contoh baris demi baris, lalu membiarkanmu menulis serta menguji kodemu sendiri.

## Batasan repo ini

Supaya ekspektasimu realistis sejak awal, ada dua hal di luar jangkauan repo gratis ini.

- **Yang hanya datang dari niat dirimu sendiri:** konsistensi hadir saat bosan atau berjam-jam buntu menghadapi error, kejujuran untuk tidak meminta AI menuliskan solusi proyekmu, serta kerelaan mengulang bagian lemah ketika hasil evaluasi masih di bawah batas lulus.
- **Yang biasanya hanya didapat lewat platform berbayar atau lingkungan kerja nyata:** ulasan karier dan *code review* dari senior engineer manusia (AI tetap bisa salah atau terlalu lunak), biaya langganan kuota AI agent atau model berbayar, infrastruktur cloud berbayar lengkap dengan trafik pengguna dan insiden tim *on-call* sungguhan, serta sertifikat terakreditasi dan penyaluran kerja.

## Cara mulai dalam 30 detik

1. **Mulai bersama AI mentor (disarankan):** Buka chat AI di folder proyek ini dan tulis `"Halo, saya baru clone repo ini dan mau belajar"`. Mengikuti aturan [AGENTS.md](AGENTS.md), mentor akan melakukan asesmen singkat mengenai gaya belajar, pengalaman, kenyamanan matematika dasar (fungsi, logaritma, limit, kalkulus), serta target kariermu. Kamu bebas memilih **Track A (`Eren Mode`)** untuk jalur penuh Full-Stack (`HTML, CSS, JS, React, Python`) hingga Software Architect dan AI Engineer, atau **Track B** untuk fokus peran (Frontend, Backend, DevOps, Cybersecurity, QA, Technical PM, AI Engineer) maupun bahasa lain (`Go, Rust, C++, C#, Swift, Kotlin, PHP`) seperti dipetakan di [daftar jalur belajar](docs/curriculum/learning-tracks.md). Setelah memilih, AI otomatis menyiapkan ruang pribadimu di `my-learning/` dari [templates/my-learning/](templates/my-learning/MEMORY.template.md), yang dikecualikan di [.gitignore](.gitignore) agar progresmu tetap pribadi.
2. **Mulai mandiri tanpa AI:** Pastikan `Node.js >= 22` sudah terpasang (`node --version`), baca [panduan Tier 0](docs/onboarding/start-here-zero-to-one.md), jalankan `node --test exercises/starter/tier-1/01-js-basics.test.js` (atau starter Tier 2 di [exercises/README.md](exercises/README.md)), dan buka [02-html-css-card.html](exercises/starter/tier-1/02-html-css-card.html). Peta utuhnya ada di [gambaran kurikulum](docs/curriculum/curriculum-overview.md) dan [graf ketergantungan materi](docs/architecture/knowledge-dependency-graph.md).

## Peta kurikulum menuju Software Architect

Pillar A meminjam fondasi Computer Science dari [Coding Interview University](https://github.com/jwasham/coding-interview-university) (`CC-BY-SA-4.0`), [OSSU CS](https://github.com/ossu/computer-science) (`MIT`), dan [JS Algorithms](https://github.com/trekhleb/javascript-algorithms) (`MIT`), lalu disambungkan ke Pillar B untuk keahlian rekayasa praktis dan produksi. Perbandingan keputusan teknis (*Sessions vs JWT*, *SQL vs NoSQL*, *Modular Monolith vs Microservices*, *ORM vs Raw SQL*) dirangkum di [docs/decisions/](docs/decisions/README.md).

| Domain | Fokus Materi | Mulai di Tier |
| :--- | :--- | :---: |
| [02 - Pemrograman (`Python` dan `JS`)](curriculum/02-programming/README.md) | Variabel, logika, fungsi, OOP, pemrograman fungsional, struktur data bawaan, debugging | Tier 1 |
| [04 - Frontend (`HTML/CSS` ke `React`)](curriculum/04-frontend-engineering/README.md) | HTML5 semantik, Flexbox, Grid, DOM aman, React, Next.js, WCAG, pertahanan XSS | Tier 1 & 3 |
| [08 - Kualitas dan Testing](curriculum/08-testing/README.md) | Unit test (`node:test` dan `unittest`), tes integrasi API dan database asli, E2E, load test | Tier 1 & 3 |
| [09 - DevOps dan Infrastruktur](curriculum/09-devops/README.md) | Linux, Git aman, Docker multi-stage, Nginx, CI/CD, IaC, observability | Tier 1 & 4 |
| [01 - Computer Science](curriculum/01-computer-science/README.md) | Matematika CS, memori, cache, Big-O, DSA, OS, jaringan, sistem terdistribusi | Tier 2 & 4 |
| [03 - Database Engineering](curriculum/03-database-engineering/README.md) | Desain relasional, SQL, normalisasi, B-Tree/GIN index, `EXPLAIN`, ACID PostgreSQL | Tier 2 |
| [05 - Backend Engineering](curriculum/05-backend-engineering/README.md) | REST API berlapis, *Idempotency-Key*, auth/otorisasi, cache, queue, rate limiting | Tier 3 |
| [06 - Software Architecture](curriculum/06-software-architecture/README.md) | Modular Monolith, DDD, Hexagonal, design patterns, system design, sistem AI/RAG, ADR | Tier 3 & 4 |
| [07 - Security Engineering](curriculum/07-security-engineering/README.md) | Threat modeling STRIDE, kriptografi praktis, OWASP Top 10, secrets, keamanan container | Tier 3 & 4 |
| [10 - Production Engineering dan SRE](curriculum/10-production-engineering/README.md) | SLI/SLO, Error Budget, Four Golden Signals, Circuit Breaker, Chaos Engineering | Tier 4 |
| [11 - AI Engineering & Applied ML](curriculum/11-ai-engineering/README.md) | Matematika AI, Classical ML, Neural Nets/Transformers, RAG/Vector DB, Agents/MCP, Evals & Keamanan AI | Tier 2–5 |

## Sistem evaluasi, nilai rapor, dan KKM 77

Di [learning-experience-design.md](docs/learning-methodology/learning-experience-design.md), setiap materi melewati enam tahap (`Stage A-F`: paham konsep, latihan terpandu, bangun dari nol plus tes, analisis trade-off, terapkan di proyek nyata, dan pengulangan berkala). Penilaian dijaga lewat tiga lapis dengan batas lulus minimal **77 / 100**:

1. *Flashcard* kilat setiap dua sampai tiga sub-materi untuk menyegarkan ingatan tanpa penalti nilai.
2. UTS pilihan ganda (5-8 soal) di tengah blok yang menggabungkan logika konsep, tebak output, dan mode *Error Detective* untuk berburu bug tersembunyi.
3. UAS gabungan Pilihan Ganda (`30%`), Essay penalaran dan *edge case* (`30%`), serta Project mandiri dari nol (`40%`) lintas topik.
4. Nilai di bawah 77 (atau metrik `M1-M5` di bawah `3.5`) otomatis masuk jalur **Remedial Cerdas**: mentor membedah akar kekeliruan, memberi latihan mikro lima menit di bagian lemah, lalu menguji ulang dengan soal variasi baru.

Panduan di `curriculum/` sengaja dibuat ringkas agar sesi belajar berjalan aktif di [exercises/](exercises/README.md), [projects/](projects/README.md), dan [assessments/](assessments/README.md). Flashcard harian, kuis UTS Pilihan Ganda, soal variasi Remedial Cerdas, dan detail *12 mini-project* dibuat secara dinamis oleh AI mentor selama sesi belajar sesuai profilmu, sementara mode mandiri tetap dapat mengikuti modul ringkas, starter code Tier 1–2, dan panduan proyek serta evaluasi per Tier di repositori.

## Saran praktis dan pesan untukmu

- Kejar paham tuntas sampai tembus nilai 77 pada satu modul daripada melompati banyak bab dengan ingatan rapuh.
- Tulis rencana Input, Process, Output, dan *edge case* dua menit sebelum menyentuh editor kode.
- Anggap semua kode saran AI sebagai draf awal yang wajib diuji di terminal (pelajari prinsipnya di [AI-Assisted Engineering Bernalar Kritis](curriculum/02-programming/prog-ai-assisted-engineering.md)).
- Jika memakai IDE AI yang mendukung sistem *skills* opsional (seperti `ponytail`, `humanizer`, dan `i-have-adhd` pada Antigravity), aturan di [AGENTS.md](AGENTS.md) tetap berjalan tanpa mewajibkan skill tambahan tersebut terpasang.

Setiap engineer senior yang terlihat tenang membaca log rumit hari ini pernah bingung melihat program pertamanya error. Kamu tidak tertinggal. Ambil ritme yang manusiawi, istirahat saat kepala penuh, lalu lanjutkan lagi satu langkah kecil saat siap.

## Validasi dan lisensi

Untuk berkontribusi, baca [CONTRIBUTING.md](CONTRIBUTING.md) lalu jalankan validator tanpa library eksternal (`Node.js >= 22`, atau `node scripts/validate.mjs --with-snapshots` jika kamu meng-clone snapshot lokal):

```bash
node scripts/validate.mjs
```

Seluruh 80 sumber resmi tercatat di [source-registry.yaml](research/source-registry.yaml) (didampingi [164 referensi terverifikasi AI Engineer](docs/curriculum/ai-engineer/README.md)), diaudit di [source-repository-audit.md](docs/research/source-repository-audit.md), dan diperiksa lisensinya di [license-compliance-report.md](docs/research/license-compliance-report.md). Karya orisinal repositori ini berlisensi [MIT](LICENSE) dengan menghormati lisensi `CC-BY-SA-4.0`, `CC-BY-4.0`, `Apache-2.0`, dan `CC0-1.0` pada masing-masing sumber.
