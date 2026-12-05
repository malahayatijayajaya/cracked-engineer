# System Design, Event-Driven Architecture, Queue & Trade-Offs

- **ID Topik:** `arch-system-design-event-driven` | **Domain:** `06-software-architecture` | **Tier:** Advanced (Tier 4)
- **Prasyarat:** `arch-modular-monolith-ddd-patterns`, `cs-distributed-systems-fundamentals`

---

## 1. Tujuan Belajar

1. **Paham Konsep:** Mengerti peran Load Balancer, CDN, Read Replica vs Sharding, Message Queue vs Event Stream, Saga, dan **Transactional Outbox**.
2. **Analisis Skala:** Menghitung perkiraan **QPS (Permintaan per Detik)**, kapasitas disk, dan bandwidth sebelum memilih infrastruktur.
3. **Desain Architect:** Menghindari kehilangan data saat mengirim event (*dual-write bug*) dan menuliskan setiap keputusan besar dalam **ADR**.

---

## 2. Kerangka Berpikir Software Architect dalam 4 Langkah

1. **Kunci Kebutuhan & Batas:** Apa fitur utamanya? Berapa pengguna aktif harian, rasio baca:tulis (`100:1` vs `1:1`), target `p99` latensi, dan anggaran biaya?
2. **Hitung Angka Kasar (*Back-of-the-Envelope*):** `1 hari ≈ 86.400 detik (~100.000 dtk)`. Jika ada `100 juta` request/hari -> rata-rata `~1.150 QPS` (puncak `~3.500 QPS`). Angka ini sering masih sangat sanggup ditangani PostgreSQL + index rapi + cache tanpa langsung bikin sistem rumit!
3. **Rancang Model Data & Kontrak API:** Tentukan kunci partisi (*sharding key*), strategi index, pagination cursor, dan idempotency.
4. **Tangani Titik Rawan & Komunikasi Asinkron:** Gunakan pola **Transactional Outbox** agar penulisan DB dan pengiriman event ke queue selalu sinkron:

```text
[1 Transaksi DB]: Simpan Order + Simpan baris Outbox (pending) ──▶ COMMIT bersamaan!
                                                                      │
[Worker Outbox] ──▶ Kirim ke Queue/Kafka ──▶ Tandai sudah terkirim ───┘
```

Jangan pernah memanggil `await db.simpan(); await broker.kirim();` terpisah tanpa outbox—kalau server mati di tengahnya, pesanan tersimpan tapi notifikasi/event hilang selamanya!

---

## 3. Sumber & Lisensi

- *Materi System Design:* `donnemartin/system-design-primer` (`CC-BY-4.0`) & `skills-for-antigravity` (`Apache-2.0`).
- *Kerangka berpikir & Outbox:* Engineering Academy (`MIT`).
