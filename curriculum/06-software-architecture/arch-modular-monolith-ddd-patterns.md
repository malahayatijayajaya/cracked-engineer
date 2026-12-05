# Modular Monolith, DDD, Hexagonal Architecture & Design Patterns

- **ID Topik:** `arch-modular-monolith-ddd-patterns` | **Domain:** `06-software-architecture` | **Tier:** Intermediate (Tier 3)
- **Prasyarat:** `be-caching-jobs-rate-limiting`, `cs-algorithms-sorting-graphs-dp`

---

## 1. Tujuan Belajar

1. **Paham Konsep:** Mengerti **Modular Monolith**, **Hexagonal Architecture (Ports & Adapters)**, **Domain-Driven Design (Bounded Context & Aggregate)**, **SOLID**, dan Design Patterns inti.
2. **Praktik:** Menulis modul bisnis vertikal (`billing/`, `orders/`) yang inti domainnya bersih `100%` dari kode HTTP/SQL.
3. **Penilaian Software Architect:** Memakai [ADR-003](file:///c:/Engineering%20Academy/docs/decisions/ADR-003-modular-monolith-vs-microservices.md) untuk menjaga sistem tetap sederhana dalam Modular Monolith sebelum memecah Microservices, serta menghindari over-engineering Design Patterns.

---

## 2. Analogi Kapal Selam & Colokan Port (Hexagonal Architecture)

```text
  [Controller HTTP] ──▶ [Use-Case Handler] ──▶ [Inti Domain Bisnis (Murni)]
                                │
                                ▼ (Kontrak Interface / Port)
                       [Adapter PostgreSQL / Payment]
```

- **Aturan Ketergantungan Mengarah ke Dalam:** Inti bisnis (`Order`, aturan diskon, validasi saldo) adalah pusat yang berharga. Ia hanya mendefinisikan kebutuhan lewat interface (*Port*, misalnya `OrderRepository`), lalu bagian luar (*Adapter*) yang menyesuaikan ke PostgreSQL atau Express/FastAPI. Kalau besok ganti database atau framework web, **otak bisnis tidak rusak!**
- **Kenapa Modular Monolith Dulu, Bukan Langsung Microservices?** Microservices menambah latensi jaringan, bug transaksi tersebar, dan kerumitan deployment. Mulailah dari **1 aplikasi terstruktur rapi per modul bisnis**—di mana Modul A **dilarang** melakukan `JOIN` langsung ke tabel Modul B, melainkan berkomunikasi lewat interface modul atau event.
- **Design Patterns secukupnya:** Pahami **Strategy** (ganti algoritma pembayaran), **Factory**, **Adapter**, dan **Observer**, tapi hanya pakai saat variasi benar-benar muncul—jangan membungkus 1 class sederhana dengan 4 lapisan abstraksi kosong!

---

## 3. Sumber & Lisensi

- *Materi Hexagonal, DDD & Patterns:* `Sairyss/domain-driven-hexagon` (`MIT`), `kamranahmedse/design-patterns-for-humans` (`CC-BY-4.0`), `skills-for-antigravity` (`Apache-2.0`).
- *Penjelasan & batasan arsitek:* Engineering Academy (`MIT`).
