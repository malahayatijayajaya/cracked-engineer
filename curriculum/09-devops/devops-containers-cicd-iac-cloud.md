# Docker, Nginx, CI/CD, Cloud, IaC & Stack Observabilitas (`devops-containers-cicd-iac-cloud`)

- **ID Topik:** `devops-containers-cicd-iac-cloud` | **Domain:** `09-devops` | **Tier:** Intermediate (Tier 4)
- **Prasyarat:** `devops-linux-cli-git`, `be-http-rest-api-architecture`, `testing-integration-e2e-perf-review`

---

## 1. Tujuan Belajar

1. **Mengerti dari Nol:** Paham apa masalah *"di laptopku jalan kok, kenapa di server error?"*, apa itu **Container Docker**, **Reverse Proxy Nginx**, dan **Pipeline CI/CD**.
2. **Praktik Aman:** Menulis `Dockerfile` *multi-stage* non-root, menyambungkan aplikasi + PostgreSQL dengan `compose.yaml` ber-*healthcheck*, dan membuat workflow tes otomatis.
3. **Kebijaksanaan Skala:** Menerapkan [ADR-006](file:///c:/Engineering%20Academy/docs/decisions/ADR-006-deployment-single-node-containers-vs-kubernetes.md)—pakai container sederhana terlebih dulu sebelum memaksakan kerumitan Kubernetes.

---

## 2. Analogi Kotak Kontainer Kapal, Resepsionis & Robot Pabrik

- **Docker Container (*Kotak Pengiriman Standar*):** Tanpa Docker, server butuh instalasi Node/Python versi persis sama secara manual. Dengan Docker, kamu membungkus **kode + versi Node/Python + pengaturan sistem** dalam satu kotak rapi (*image*) yang berjalan identik di laptop Windows/Mac maupun server Linux!
- **Nginx Reverse Proxy (*Resepsionis Pintu Depan*):** Pengguna internet tidak langsung masuk ke port aplikasi (`3000`). Mereka mengetuk Nginx di pintu `443` (HTTPS), Nginx mengurus sertifikat TLS, membatasi spam, lalu meneruskan permintaan ke aplikasi di belakangnya.
- **CI/CD (*Robot Quality Control Otomatis*):** Setiap kali kamu melakukan `git push`, GitHub Actions otomatis menjalankan unit test & linter (**CI**), dan jika hijau baru boleh dikirim ke server (**CD**).
- **3 Pilar Observabilitas:** **Logs** (catatan kejadian per baris), **Metrics** (angka grafik suhu/error/latensi), dan **Traces** (jejak perjalanan 1 request melintasi layanan).

---

## 3. Blueprint Dockerfile Produksi Minimal & Aman

```dockerfile
FROM node:24-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

FROM node:24-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY --from=deps /app/node_modules ./node_modules
COPY src ./src
USER node
EXPOSE 3000
HEALTHCHECK --interval=15s --timeout=3s CMD wget -qO- http://127.0.0.1:3000/healthz || exit 1
CMD ["node", "src/server.js"]
```

*(Aturan keamanan wajib: jalankan proses sebagai `USER node` non-root, jangan pernah menyalin file `.env` atau secret ke dalam image!)*

---

## 4. Sumber & Lisensi

- *Pola container & infra:* `skills-for-antigravity` (`Apache-2.0`), `nodebestpractices` (`CC-BY-SA-4.0`), Cloudflare Docs (`Reference Only`).
- *Analogi dasar & blueprint:* Engineering Academy (`MIT`).
