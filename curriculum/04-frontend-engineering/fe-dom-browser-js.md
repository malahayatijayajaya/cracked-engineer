# Browser, DOM Tree, Event & Mengambil Data (`fetch`)

- **ID Topik:** `fe-dom-browser-js` | **Domain:** `04-frontend-engineering` | **Tier:** Core (Tier 1)
- **Prasyarat:** `fe-html-css-layout`, `prog-oop-fp-modules`

---

## 1. Tujuan Belajar

1. **Paham Konsep:** Mengerti bagaimana browser mengubah HTML menjadi **DOM Tree** (pohon elemen), cara kerja klik merambat (*event bubbling*), dan cara browser meminta data ke server (*async `fetch`*).
2. **Praktik:** Membuat UI interaktif menggunakan **1 listener delegasi**, menampilkan teks user dengan aman (`textContent`), dan memanggil API dengan `AbortController` timeout.
3. **Jembatan ke React:** Merasakan sendiri kenapa mengupdate banyak elemen DOM secara manual itu rawan lupa sinkron—alasan utama kenapa React diciptakan!

---

## 2. Analogi Pohon Silsilah & Resepsionis Gedung

- **DOM (*Document Object Model*):** Saat browser membaca HTML, ia menyusunnya seperti pohon bercabang: `<body>` adalah batang utama, punya cabang `<main>`, lalu `<section>`, lalu `<button>`. JavaScript bisa menyentuh cabang-cabang ini agar teks berubah atau kotak muncul/hilang.
- **Event Delegation = Resepsionis Gedung:** Jika ada 500 kartu di layar, jangan pasang 500 satpam (`addEventListener`) di tiap tombol! Pasang **1 resepsionis** di pembungkus luarnya (`<section>`), lalu cek tombol mana yang diklik lewat `event.target.closest("button")`.

---

## 3. Contoh Aman Mengambil Data & Menampilkan ke Layar

```js
// Mengambil data dari server dengan batas waktu (timeout) 4 detik
export async function ambilJsonAman(url, timeoutMs = 4000) {
  const pengontrol = new AbortController();
  const timer = setTimeout(() => pengontrol.abort(), timeoutMs);
  try {
    const respon = await fetch(url, { signal: pengontrol.signal });
    // HATI-HATI: fetch() tidak otomatis error saat HTTP 404/500! Wajib cek respon.ok:
    if (!respon.ok) throw new Error(`Gagal memuat (HTTP ${respon.status})`);
    return await respon.json();
  } finally {
    clearTimeout(timer);
  }
}

// KEAMANAN WAJIB (Anti-XSS):
// Jika menampilkan teks dari user, selalu pakai .textContent, JANGAN .innerHTML!
// elemenJudul.textContent = namaDariUser;
```

---

## 4. Sumber & Lisensi

- *Rujukan DOM & async MDN:* `mdn/learning-area` (`CC0-1.0`) & `mdn/curriculum` (`CC-BY-SA-2.5`).
- *Analogi & contoh aman:* Engineering Academy (`MIT`).
