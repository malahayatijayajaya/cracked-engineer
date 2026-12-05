# Evaluasi Penguasaan Tier 3 (Tanpa Contekan & Tulis Ulang)

1. **API & Autentikasi:** Bandingkan sesi cookie `HttpOnly` vs JWT di `localStorage` terhadap ancaman XSS dan kebutuhan cabut akses instan ([ADR-001](file:///c:/Engineering%20Academy/docs/decisions/ADR-001-authentication-sessions-vs-jwt.md)). Bagaimana mencegah celah BOLA/IDOR di `GET /invoices/:id`?
2. **React & Frontend:** Perbaiki komponen React yang menyalin `props.items` ke `useState` memakai `useEffect`, lalu jelaskan bug sinkronisasi yang berhasil dihilangkan.
3. **Batas Arsitektur & Protokol Real-Time:** Menurut [ADR-003](file:///c:/Engineering%20Academy/docs/decisions/ADR-003-modular-monolith-vs-microservices.md), apa aturan komunikasi antar modul di Modular Monolith? Kapan cukup memakai **SSE** dibanding **WebSockets**, dan 3 pemeriksaan wajib apa yang harus ada di endpoint webhook pembayaran?
4. **Kasus Lintas Topik:** Tepat pukul 00:00 saat ribuan kunci cache kedaluwarsa bersamaan, latensi `p99` API melonjak ke `4 detik`. Jelaskan akar masalahnya lintas Cache TTL, query DB, dan connection pool, serta berikan perbaikan 2 lapis.

