# Dasar Sistem Terdistribusi (Konsensus, Replikasi & CAP)

- **ID Topik:** `cs-distributed-systems-fundamentals` | **Domain:** `01-computer-science` | **Tier:** Advanced (Tier 4)
- **Prasyarat:** `cs-networking-fundamentals`, `db-transactions-acid-postgresql`, `cs-algorithms-sorting-graphs-dp`

---

## 1. Tujuan Belajar

1. **Paham Konsep:** Mengerti kenapa komputer yang terhubung lewat jaringan gagal dengan cara jauh lebih rumit daripada 1 komputer tunggal (jam meleset, kabel putus separuh, *split-brain*).
2. **Analisis Trade-Off:** Menerapkan teorema **CAP & PACELC** serta menghitung **Quorum ($R + W > N$)** pada replikasi database.
3. **Desain Aman:** Menggabungkan **Idempotency Key** + **Exponential Backoff with Jitter** agar pengiriman ulang aman dari transaksi ganda.

---

## 2. Analogi & Mental Model Inti

- **Kenapa Sistem Terdistribusi Sulit?** Di 1 komputer, data ada atau error langsung kelihatan. Di banyak server lewat jaringan, jika Server A mengirim perintah `"potong saldo"` ke Server B lalu tidak dapat jawaban: **apakah Server B mati sebelum memproses, atau sudah memproses tapi balasan ACK-nya hilang di jalan?**
- **CAP & PACELC dalam Bahasa Sederhana:**
  - **Saat kabel antar server putus (*Partition*):** Kamu harus memilih **tetap menjawab walau data mungkin agak basi (*Availability*)**, atau **menolak sementara agar tidak memberi data salah (*Consistency*)**.
  - **Saat jaringan normal (*Else*):** Kamu tetap harus memilih antara **respon secepat mungkin (*Latency*)** vs **menunggu seluruh replika mencatat (*Consistency*)**.
- **Aturan Quorum ($R + W > N$):** Jika punya `3` salinan database ($N=3$), menulis minimal ke `2` server ($W=2$) dan membaca dari `2` server ($R=2$) menjamin minimal ada `1` server yang pasti memegang data terbaru.

---

## 3. Contoh Praktis: Retry dengan Backoff & Jitter Acak (JavaScript)

Jika 10.000 aplikasi gagal bersamaan lalu mencoba ulang persis detik ke-2, ke-4, ke-8 secara serempak, server yang baru pulih langsung tumbang lagi (*retry storm*). Tambahkan jeda acak (*jitter*) untuk menyebar beban:

```js
export function jedaCobaUlangMs(percobaanKe, dasarMs = 100, batasMs = 5000) {
  const maks = Math.min(batasMs, dasarMs * 2 ** percobaanKe);
  return Math.floor(Math.random() * maks); // Full jitter menyebar retry dengan merata
}
```

---

## 4. Jembatan ke Dunia Software Architect

- **Arsitektur Event (`arch-system-design-event-driven`):** Melahirkan pola **Transactional Outbox** dan **Idempotent Consumer** agar pembayaran/order tidak pernah terproses dua kali.
- **Keandalan Produksi (`prod-sre-slos-resilience-chaos`):** Menjelaskan kenapa replikasi lintas wilayah mempengaruhi *RPO/RTO* dan *Error Budget* SLO.

---

## 5. Sumber & Lisensi

- *Rujukan konsep:* `system-design-primer` (`CC-BY-4.0`), `coding-interview-university` (`CC-BY-SA-4.0`), `ossu/computer-science` (`MIT`), Stripe Idempotency (`Reference Only`).
- *Penjelasan & kode:* Engineering Academy (`MIT`).
