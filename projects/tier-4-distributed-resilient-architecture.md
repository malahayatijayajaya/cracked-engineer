# Proyek Tier 4 — Platform Event-Driven Tahan Banting & Paket SRE

- **Domain Terintegrasi:** `01-computer-science` (Distributed Systems), `06-software-architecture` (System Design), `07-security-engineering` (Infra/IR), `09-devops`, `10-production-engineering`
- **Prasyarat:** Seluruh modul Tier 4 + [ADR-001..ADR-006](file:///c:/Engineering%20Academy/docs/decisions/README.md)

## Spesifikasi Bangun Sendiri
1. **Pipeline Event Andal:** Tambahkan tabel **Transactional Outbox** PostgreSQL dan worker relai asinkron yang idempotent dengan Dead-Letter Queue (DLQ).
2. **Kemas Produksi:** Dockerfile *multi-stage* non-root, reverse proxy Nginx ber-header keamanan & timeout, Docker Compose dengan *healthcheck*, dan pipeline CI otomatis.
3. **Portofolio Software Architect:**
   - Diagram arsitektur lengkap dengan batas kepercayaan (*trust boundary*) dan titik gagal.
   - `3` ADR buatan sendiri tentang skala DB, jaminan pengiriman queue, dan batas deployment.
   - Definisi SLI/SLO, alert **Four Golden Signals**, laporan eksperimen Chaos Game-Day, dan Runbook insiden.
