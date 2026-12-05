# Evaluasi Penguasaan Tier 4 (Gerbang Akhir Software Architect)

1. **Konsistensi Terdistribusi:** Jelaskan celah crash tepat di antara `db.simpan()` dan `broker.kirim()`, lalu buktikan bagaimana **Transactional Outbox + Idempotent Consumer** menghilangkan kehilangan pesan.
2. **Retry & Backpressure:** Kenapa retry otomatis tanpa jeda acak (*jitter*) memperparah gangguan kecil menjadi mati total? Tulis rumus *full-jitter exponential backoff*.
3. **Matematika SRE:** Hitung ketersediaan total dari `8` layanan sinkron berantai yang masing-masing punya keandalan `99.9%` (`cs-math-discrete-probability` + `prod-sre-slos-resilience-chaos`), dan jelaskan kebijakan saat *Error Budget* bulanan tersisa `0%`.
4. **Kontrak API & Sistem AI Produksi:** Kenapa mengganti nama field JSON di API tanpa versi baru merusak aplikasi mobile pengguna? Jelaskan kenapa dokumen hasil RAG diperlakukan sebagai input tidak tepercaya dan bagaimana Hexagonal *Port* melindungi aplikasi saat provider LLM berubah.
5. **Sidang Arsitektur (`Stage E`):** Presentasikan diagram sistem Proyek Tier 4, batas kepercayaan STRIDE, estimasi kapasitas, dan `3` ADR buatanmu sendiri—pertahankan alasan kenapa arsitekturmu menghindari kerumitan operasional berlebih ([ADR-006](file:///c:/Engineering%20Academy/docs/decisions/ADR-006-deployment-single-node-containers-vs-kubernetes.md)).
