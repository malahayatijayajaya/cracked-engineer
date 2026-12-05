# Hash Table & Cara Menangani Tabrakan (*Collision*)

- **ID Topik:** `cs-data-structures-hash-tables` | **Domain:** `01-computer-science` | **Tier:** Core (Tier 2)
- **Prasyarat:** `cs-data-structures-linear`

---

## 1. Tujuan Belajar

1. **Paham Konsep:** Mengerti bagaimana kunci teks (`"user:42"`) diubah menjadi nomor laci array $O(1)$ oleh *hash function*, dan bagaimana *chaining* vs *linear probing* menangani dua kunci yang masuk ke laci sama.
2. **Implementasi:** Membuat sendiri Hash Table dengan *linear probing*, penanda *tombstone* saat menghapus data, dan pembesaran otomatis (*rehash*).
3. **Insting Architect:** Mengerti batas Hash Index di database, serangan *HashDoS*, dan *consistent hashing* di cache terdistribusi.

---

## 2. Analogi Loker Penitipan Barang

```text
Kunci "sari@mail.com" ──▶ hash() ──▶ angka 839201 ──▶ % 8 laci ──▶ Laci Nomor 1
```
- **Bagaimana kalau Laci 1 sudah terisi barang `"budi@mail.com"`?** (Disebut *Collision*):
  1. **Separate Chaining:** Gantung kantong/daftar kecil di Laci 1 untuk menampung keduanya.
  2. **Open Addressing (Linear Probing):** Geser cek Laci 2, 3, dst sampai ketemu slot kosong. Saat menghapus item, wajib tinggalkan penanda **"Bekas Dihapus" (*Tombstone*)** supaya pencarian kunci yang sempat digeser tidak berhenti di tengah jalan!
- **Batas Penting:** Jika laci terisi $> 70\%$ (*load factor* $\alpha > 0.7$), tabrakan melonjak—tabel harus digandakan ukurannya (*rehashing*).

---

## 3. Contoh Implementasi: Linear Probing Hash Table (Python)

```python
class LinearHashTable:
    _TOMBSTONE = object()

    def __init__(self, cap: int = 8) -> None:
        self._keys: list[object] = [None] * cap
        self._vals: list[object] = [None] * cap
        self._count = 0

    def _cari_slot(self, key: str, keys: list[object]) -> int:
        idx = hash(key) % len(keys)
        slot_bekas = -1
        while keys[idx] is not None:
            if keys[idx] is self._TOMBSTONE and slot_bekas == -1:
                slot_bekas = idx
            elif keys[idx] == key:
                return idx
            idx = (idx + 1) % len(keys)
        return slot_bekas if slot_bekas != -1 else idx

    def set(self, key: str, val: object) -> None:
        if (self._count + 1) / len(self._keys) > 0.65:
            self._resize(len(self._keys) * 2)
        idx = self._cari_slot(key, self._keys)
        if self._keys[idx] in (None, self._TOMBSTONE):
            self._count += 1
        self._keys[idx] = key
        self._vals[idx] = val

    def _resize(self, new_cap: int) -> None:
        old_k, old_v = self._keys, self._vals
        self._keys, self._vals = [None] * new_cap, [None] * new_cap
        self._count = 0
        for k, v in zip(old_k, old_v):
            if k not in (None, self._TOMBSTONE):
                self.set(str(k), v)
```

---

## 4. Jembatan ke Dunia Software Architect

- **Bahasa Pemrograman (`prog-language-data-structures`):** `Map`/`Set` di JS dan `dict`/`set` di Python dibangun di atas Hash Table ini.
- **Database (`db-indexing-and-query-optimization`):** Hash Index super cepat untuk `WHERE id = 42`, tetapi **gagal** untuk `ORDER BY` atau `WHERE harga > 10000` (karena kunci diacak!)—itulah kenapa database butuh **B-Tree**.

---

## 5. Sumber & Lisensi

- *Spesifikasi & konsep:* `coding-interview-university` (`CC-BY-SA-4.0`) & `trekhleb/javascript-algorithms` (`MIT`).
- *Analogi & kode Python:* Engineering Academy (`MIT`).
