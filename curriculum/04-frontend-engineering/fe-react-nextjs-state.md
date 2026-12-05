# React, Next.js, Manajemen State & Data Fetching

- **ID Topik:** `fe-react-nextjs-state` | **Domain:** `04-frontend-engineering` | **Tier:** Intermediate (Tier 3)
- **Prasyarat:** `fe-dom-browser-js`

---

## 1. Tujuan Belajar

1. **Paham Konsep:** Mengerti kenapa React memakai *UI = f(state)* (tampilan adalah hasil dari data saat ini), peran `key` di list, aturan Hooks, dan batas **Server vs Client Components** di Next.js.
2. **Praktik:** Membuat komponen bersih dengan *loading, empty, dan error states* tanpa *prop drilling* berlebihan atau `useEffect` yang tidak perlu.
3. **Arsitektur Frontend:** Memilah jenis state dengan tepat (**UI Lokal**, **URL Query**, **Server Cache**).

---

## 2. Analogi Papan Skor Otomatis (Bukan Gambar Manual di DOM)

Saat memakai DOM biasa (`fe-dom-browser-js`), kalau skor berubah kamu harus mencari elemen `<span>` dan mengubah teksnya secara manual di banyak tempat. Di React, kamu cukup menyimpan data (`score = 10`), dan React otomatis menggambar ulang bagian layar yang berubah!

### Kapan Pakai Jenis State yang Tepat?
1. **Bisa dihitung langsung dari `props`/`state`?** Hitung langsung saat render (**jangan** duplikasi ke `useState` lewat `useEffect`).
2. **Filter, tab, atau nomor halaman yang enak dibagikan lewat link?** Taruh di **URL (`?page=2&cari=api`)**.
3. **Data dari Backend API?** Pakai Server Components atau *server cache* (`TanStack Query`), jangan disimpan campur aduk dengan state modal.
4. **State lokal kecil** (modal terbuka/tertutup, teks ketikan)? Simpan dekat di komponennya sendiri.

---

## 3. Contoh Praktis (Hitung Langsung Saat Render, Tanpa `useEffect` Mubaazir)

```jsx
// BAIK: Daftar tersaring dihitung langsung saat render—bebas bug out-of-sync!
export function DaftarUser({ users, kataKunci }) {
  const bersih = kataKunci.trim().toLowerCase();
  const tampil = users.filter((u) => u.name.toLowerCase().includes(bersih));

  if (tampil.length === 0) return <p role="status">Tidak ada user yang cocok.</p>;
  return <ul>{tampil.map((u) => <li key={u.id}>{u.name}</li>)}</ul>;
}
```

---

## 4. Sumber & Lisensi

- *Pola React & Next.js:* `skills-for-antigravity` (`Apache-2.0`) & `mdn/curriculum` (`CC-BY-SA-2.5`).
- *Penjelasan & contoh:* Engineering Academy (`MIT`).
