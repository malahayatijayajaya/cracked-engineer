# Engineering Academy

Belajar software engineering hari ini sering terasa berat. Tutorial menumpuk di mana-mana, istilah teknis datang bertubi-tubi, dan perkembangan AI membuat banyak orang cemas apakah kerja keras mempelajari fondasi masih ada artinya.

Engineering Academy dibuat untuk menemani siapa pun yang ingin belajar dengan tenang dan jujur, mulai dari orang yang belum pernah menyentuh baris kode sama sekali sampai developer yang ingin menguatkan akar rekayasanya menuju peran Software Architect. Seluruh materi dirangkai dalam satu jalur bertahap berisi 10 domain dan 40 modul kompetensi dari referensi terbuka terpercaya (`MIT`, `Apache-2.0`, `CC-BY-4.0`, `CC-BY-SA-4.0`, `CC0-1.0`) serta praktik produksi industri (`Google SRE`, `Netflix`, `Stripe`, `Cloudflare`).

## Kondisi coding di era AI dan posisi repo ini

Cara orang menulis kode sudah berubah. Dengan bantuan AI coding assistant, kerangka aplikasi bisa muncul di layar dalam hitungan detik. Banyak pemula terbantu lewat cara cepat seperti *vibe coding*, namun masalah sering datang belakangan ketika aplikasi mulai dipakai sungguhan. Saat muncul bug di produksi, perubahan fitur merusak bagian lain, atau celah keamanan terbuka, pembuatnya bingung karena tidak mengerti apa yang sebenarnya ditulis oleh mesin.

Di tengah perubahan itu, wajar jika banyak developer merasakan cemas. Pemula takut kesempatannya tertutup sebelum sempat memulai. Developer yang sudah bekerja khawatir nalar dasarnya ikut tumpul karena terlalu bergantung pada autocomplete. Di sisi lain, perusahaan makin berhati-hati menerima kode yang ditulis cepat tanpa pemahaman arsitektur, pengujian, dan keamanan.

Ke depan, developer yang paling dicari adalah mereka yang mampu mengendalikan sistem secara utuh. Skill yang perlu kamu bangun sejak hari ini meliputi:

- Merumuskan masalah yang kabur menjadi spesifikasi jelas sebelum menulis kode, lewat pemecahan masalah (*decomposition*) dan rancangan Input, Process, serta Output.
- Membaca, mengaudit, dan memperbaiki kode buatan AI maupun rekan tim secara kritis lewat *code review* dan penelusuran bug berbasis bukti.
- Mengerti cara kerja memori, struktur data, jaringan, dan desain database agar kamu tahu penyebab sistem melambat atau macet saat beban naik.
- Membangun kebiasaan pengujian otomatis (unit, integrasi, dan beban) supaya setiap perubahan berani dirilis tanpa rasa was-was.
- Memahami keamanan aplikasi, batas arsitektur, dan keandalan produksi, karena AI bisa menulis 50 baris kode dalam lima detik, tetapi manusia tetap memikul tanggung jawab saat sistem tumbang di tengah malam.

Engineering Academy mengambil posisi sebagai ruang latihan yang berpihak kepada sesama developer. Di workspace ini, AI tidak diizinkan menyuapi jawaban jadi atau mengambil alih proses berpikirmu. AI berperan sebagai mentor sabar yang menjelaskan definisi akademis serta analogi sederhana, membedah contoh kode baris demi baris, menunggu sampai kamu benar-benar paham sebelum mulai mengetik, lalu membiarkanmu menulis dan menguji kodemu sendiri.

## Cara mulai dalam 30 detik

Kamu bisa memakai repo ini bersama AI mentor maupun secara mandiri.

1. **Mulai interaktif dengan AI mentor (disarankan):** Buka chat AI di dalam folder proyek ini dan kirim pesan `"Halo, saya baru clone repo ini dan mau belajar"`. Mengikuti aturan di [AGENTS.md](AGENTS.md), mentor akan menyapamu dengan ramah, menanyakan nama panggilan serta titik awalmu, dan menawarkan jalur penuh (Tier 0 sampai Tier 4) atau jalur fokus topik tertentu. Setelah itu, AI otomatis membuatkan ruang belajar pribadimu di folder `my-learning/` dari [templates/my-learning/](templates/my-learning/MEMORY.template.md) yang berisi catatan kurikulum, log harian agar sesi tidak terputus, rapor nilai, dan folder proyek praktik terpisah. Folder `my-learning/` sudah masuk ke [.gitignore](.gitignore), jadi seluruh catatan dan nilaimu tetap aman tersimpan di perangkatmu sendiri.
2. **Mulai mandiri tanpa AI:** Jika kamu benar-benar baru di dunia IT, baca dulu [Tier 0: mulai dari nol dan kamus istilah IT](docs/onboarding/start-here-zero-to-one.md), jalankan tes pemanasan `node --test exercises/starter/tier-1/01-js-basics.test.js`, dan buka [02-html-css-card.html](exercises/starter/tier-1/02-html-css-card.html) di browser. Untuk melihat peta belajar secara utuh, baca [gambaran kurikulum](docs/curriculum/curriculum-overview.md) dan [graf ketergantungan materi](docs/architecture/knowledge-dependency-graph.md).

## Peta kurikulum menuju Software Architect

Materi dibagi ke dalam dua jalur yang saling menguatkan: Pillar A untuk fondasi Computer Science dari [Coding Interview University](https://github.com/jwasham/coding-interview-university) (`CC-BY-SA-4.0`), [OSSU CS](https://github.com/ossu/computer-science) (`MIT`), dan [JS Algorithms](https://github.com/trekhleb/javascript-algorithms) (`MIT`), serta Pillar B untuk keahlian rekayasa perangkat lunak praktis dan produksi. Perdebatan keputusan teknis klasik seperti *Sessions vs JWT*, *SQL vs NoSQL*, *Modular Monolith vs Microservices*, dan *ORM vs Raw SQL* dirangkum secara seimbang di [docs/decisions/](docs/decisions/README.md).

| Domain | Fokus Materi | Mulai di Tier |
| :--- | :--- | :---: |
| [02 - Pemrograman (`Python` dan `JS`)](curriculum/02-programming/README.md) | Variabel, logika, fungsi, modul, OOP, pemrograman fungsional, struktur data bawaan, debugging | Tier 1 |
| [04 - Frontend (`HTML/CSS` ke `React`)](curriculum/04-frontend-engineering/README.md) | HTML5 semantik, Flexbox, Grid, DOM yang aman, React, Next.js, aksesibilitas WCAG, pertahanan XSS | Tier 1 & 3 |
| [08 - Kualitas dan Testing](curriculum/08-testing/README.md) | Unit test (`node:test` dan `unittest`), tes integrasi API dan database asli, E2E, load testing | Tier 1 & 3 |
| [09 - DevOps dan Infrastruktur](curriculum/09-devops/README.md) | Terminal Linux, Git aman, Docker multi-stage, Nginx, CI/CD, IaC, observability | Tier 1 & 4 |
| [01 - Computer Science](curriculum/01-computer-science/README.md) | Matematika CS, memori, cache, Big-O, struktur data dan algoritma, OS, jaringan, sistem terdistribusi | Tier 2 & 4 |
| [03 - Database Engineering](curriculum/03-database-engineering/README.md) | Desain relasional, SQL, normalisasi, B-Tree dan GIN index, query plan `EXPLAIN`, transaksi ACID PostgreSQL | Tier 2 |
| [05 - Backend Engineering](curriculum/05-backend-engineering/README.md) | REST API berlapis, *Idempotency-Key*, autentikasi dan otorisasi, cache, antrean kerja, rate limiting | Tier 3 |
| [06 - Software Architecture](curriculum/06-software-architecture/README.md) | Modular Monolith, DDD, arsitektur Hexagonal, design patterns, system design, sistem AI/RAG, ADR | Tier 3 & 4 |
| [07 - Security Engineering](curriculum/07-security-engineering/README.md) | Threat modeling STRIDE, kriptografi praktis, OWASP Top 10, manajemen secrets, keamanan container | Tier 3 & 4 |
| [10 - Production Engineering dan SRE](curriculum/10-production-engineering/README.md) | SLI/SLO, Error Budget, Four Golden Signals, Circuit Breaker, Chaos Engineering | Tier 4 |

## Sistem evaluasi, nilai rapor, dan KKM 77

Sekadar selesai membaca tidak cukup untuk membuktikan penguasaan. Di [learning-experience-design.md](docs/learning-methodology/learning-experience-design.md), setiap topik mengikuti model kompetensi enam tahap: paham konsep tanpa catatan (`Stage A`), latihan terpandu (`Stage B`), implementasi dari file kosong lengkap dengan pengujian (`Stage C`), analisis kasus batas dan trade-off (`Stage D`), penerapan di proyek nyata (`Stage E`), serta pengulangan ingatan berkala (`Stage F`).

Agar progres belajar terukur jujur, kurikulum ini menerapkan evaluasi tiga lapis dan standar lulus minimal **77 / 100**:

1. Setiap dua sampai tiga sub-materi, mentor memberi *flashcard* kilat untuk menyegarkan ingatan tanpa penalti nilai.
2. Di tengah blok materi, kamu mengerjakan UTS berupa lima sampai delapan soal pilihan ganda yang mencampur logika konsep, tebak output kode, dan mode *Error Detective* untuk melatih insting mencari bug tersembunyi.
3. Di akhir blok atau tier, UAS menguji penguasaanmu secara menyeluruh lewat gabungan Pilihan Ganda (`30%`), Essay penalaran dan analisis kasus batas (`30%`), serta Project mandiri dari file kosong (`40%`) yang mencampur skenario lintas topik.
4. Modul atau ujian dinyatakan lulus saat Nilai Rapor mencapai minimal **77 / 100** tanpa ada metrik praktik `M1-M5` di bawah `3.5` atau komponen ujian di bawah `70`. Skor di bawah 77 otomatis masuk ke jalur remedial cerdas: mentor mencari akar kekeliruannya, mengajakmu latihan mikro lima menit di bagian yang lemah, lalu menguji ulang dengan soal variasi baru.

Panduan modul di `curriculum/` sengaja ditulis ringkas sebagai peta belajar agar kamu tidak tenggelam dalam teks panjang. Pendalaman bertahap dijalankan bersama tutor di chat, lalu dipraktikkan sendiri melalui latihan di [exercises/](exercises/README.md), studi kasus di [projects/](projects/README.md), dan evaluasi di [assessments/](assessments/README.md).

## Saran praktis untuk sesama developer

- Utamakan paham sampai tuntas daripada mengejar jumlah bab. Menuntaskan satu modul hingga tembus nilai 77 jauh lebih kuat daripada melewati sepuluh materi dengan ingatan yang rapuh.
- Biasakan menulis catatan kecil Input, Process, Output, dan kemungkinan kasus aneh sebelum membuka editor kode. Dua menit merencanakan alur akan menghemat berjam-jam waktu debugging.
- Perlakukan semua kode yang dihasilkan AI sebagai draf awal yang patut dicurigai. AI bisa mengarang nama fungsi atau melewatkan kasus batas seperti tipe data teks vs angka. Selalu buktikan dengan menjalankan tes otomatis di terminal dan pelajari prinsipnya di [AI-Assisted Engineering Bernalar Kritis](curriculum/02-programming/prog-ai-assisted-engineering.md).
- Terima error merah dan sesi remedial dengan tenang. Menemukan celah pemahaman saat belajar di laptop sendiri jauh lebih murah dan aman daripada menemuinya saat aplikasi sudah dipakai ribuan pengguna.
- Jika kamu memakai AI coding agent yang mendukung *skills*, pertimbangkan memasang skill pendamping seperti `ponytail` untuk menjaga kode tetap sederhana, `humanizer` untuk menjaga komunikasi tetap natural, dan `i-have-adhd` agar langkah penjelasan tetap ringkas dan mudah diikuti.

## Pesan untuk perjalanan belajarmu

Setiap engineer yang hari ini terlihat tenang saat membaca log sistem yang rumit pernah mengalami fase bingung melihat fungsi pertamanya gagal jalan. Mereka juga pernah salah menaruh kurung kurawal dan membaca pesan error yang sama berkali-kali sebelum akhirnya mengerti maksudnya.

Kamu tidak tertinggal. Belajar rekayasa perangkat lunak di era AI memang menuntut kejujuran mengakui bagian yang belum dipahami serta kemauan menguji diri sendiri lewat latihan nyata. Ambil ritme yang manusiawi, berhenti sebentar saat kepala mulai penuh, lalu lanjutkan lagi pelan-pelan ketika sudah siap. Jika suatu hari kamu buntu di satu baris kode, buka lagi percakapan dengan mentormu dan pecahkan masalahnya bareng-bareng.

## Validasi, kontribusi, dan lisensi

Untuk berkontribusi pada materi atau struktur kurikulum, baca [CONTRIBUTING.md](CONTRIBUTING.md) lalu pastikan seluruh tautan, graf dependensi, dan metadata lolos pengecekan tanpa library eksternal:

```bash
node scripts/validate.mjs
```

Seluruh 44 sumber eksternal tercatat di [source-registry.yaml](research/source-registry.yaml), diaudit di [source-repository-audit.md](docs/research/source-repository-audit.md), dan diperiksa kepatuhannya di [license-compliance-report.md](docs/research/license-compliance-report.md). Struktur serta penulisan orisinal repositori ini menggunakan lisensi [MIT](LICENSE) sambil menghormati lisensi `CC-BY-SA-4.0`, `CC-BY-4.0`, `Apache-2.0`, dan `CC0-1.0` pada masing-masing materi sumber.
