# HTML5 Semantik & Tata Letak CSS (Wajib Paham Sebelum React!)

- **ID Topik:** `fe-html-css-layout` | **Domain:** `04-frontend-engineering` | **Tier:** Foundational (Tier 1)
- **Prasyarat:** Tidak ada (Pintu masuk wajib sebelum DOM & React)
- **Latihan Terkait:** [02-html-css-card.html](file:///c:/Engineering%20Academy/exercises/starter/tier-1/02-html-css-card.html) & [02-html-css-card.css](file:///c:/Engineering%20Academy/exercises/starter/tier-1/02-html-css-card.css)

---

## 1. Tujuan Belajar

1. **Paham Konsep:** Mengerti kenapa HTML semantik penting, cara kerja **CSS Box Model** (`margin`, `border`, `padding`, `content`), serta beda **Flexbox** (1 dimensi) dan **CSS Grid** (2 dimensi).
2. **Praktik:** Membangun halaman web responsif (rapi di layar HP `320 px` hingga monitor `1440 px`) hanya dengan HTML & CSS murni tanpa framework.
3. **Siap Masuk React:** Memahami bahwa semua komponen React pada akhirnya menghasilkan tag HTML dan aturan CSS ini.

---

## 2. Analogi Pembangunan Rumah (Kenapa HTML & CSS Dulu?)

Banyak pemula langsung loncat ke React atau Tailwind, lalu bingung saat tombol tidak bisa ditekan keyboard atau kotak halaman melebar keluar layar. Rahasianya: **React tetap merender HTML & CSS ke browser**.
- **HTML** = kerangka tembok, pintu (`<button>`, `<a href>`), dan label ruangan (`<header>`, `<nav>`, `<main>`, `<footer>`).
- **CSS** = ukuran ruangan, jarak antar perabot, warna cat, dan tata letak.

### Visualisasi CSS Box Model (Setiap Elemen di Web Itu Kotak!)
```text
+------------------ margin (jarak luar ke kotak lain) -----------------+
|  +---------------- border (garis bingkai kotak) -----------------+  |
|  |  +------------- padding (ruang napas di dalam) ------------+  |  |
|  |  |                    CONTENT (teks/gambar)                |  |  |
|  |  +---------------------------------------------------------+  |  |
|  +---------------------------------------------------------------+  |
+---------------------------------------------------------------------+
```
**Aturan #1 CSS:** Selalu tulis `*, *::before, *::after { box-sizing: border-box; }` di baris paling atas CSS supaya `padding` dan `border` tidak membuat kotak melebar melebihi `width`!

---

## 3. Contoh Bertahap: Flexbox (1 Baris) vs CSS Grid (Banyak Kolom)

- **Pakai Flexbox** untuk menyusun item dalam **1 garis lurus** (navbar atas, deretan tombol, ikon + teks).
- **Pakai CSS Grid** untuk menyusun **kotak 2 dimensi** (daftar kartu produk, layout halaman utama).

```html
<main class="halaman">
  <section class="daftar-kartu">
    <article class="kartu">
      <h2>Dasar Database</h2>
      <p>Belajar menyimpan dan mencari data jutaan baris dalam milidetik.</p>
      <button type="button">Buka Modul</button>
    </article>
  </section>
</main>
```

```css
*, *::before, *::after { box-sizing: border-box; }

/* Otomatis jadi 1 kolom di HP, 2-3 kolom di layar lebar tanpa @media rumit! */
.daftar-kartu {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1.25rem;
}
```

---

## 4. Kesalahan Umum Pemula yang Wajib Dihindari

1. **Pakai `<div onclick="...">` sebagai tombol:** Orang yang memakai keyboard (`Tab` + `Enter`) atau tunanetra (*screen reader*) tidak bisa mengkliknya! Selalu pakai `<button type="button">` untuk aksi dan `<a href="...">` untuk pindah halaman.
2. **Menentukan `width: 1200px` kaku:** Akan terpotong dan muncul *scrollbar* horizontal di layar HP. Gunakan `max-width` dan satuan lentur (`%`, `rem`, `fr`).

---

## 5. Sumber & Lisensi

- *Latihan & modul resmi HTML/CSS:* `mdn/learning-area` (`CC0-1.0`) & `mdn/curriculum` (`CC-BY-SA-2.5` / `CC0-1.0`).
- *Penjelasan pemula & jembatan pra-React:* Engineering Academy (`MIT`).
