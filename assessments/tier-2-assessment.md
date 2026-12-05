# Evaluasi Penguasaan Tier 2 (Tanpa Contekan & Tulis Ulang)

1. **Kompleksitas & Memori:** Kenapa `Linked List` sering lebih lambat saat ditelusuri dibanding `Array` padahal keduanya sama-sama $O(n)$?
2. **Hash Table & Tree:** Kenapa Hash Table *linear probing* butuh penanda *tombstone* saat menghapus item, dan kenapa PostgreSQL memakai B+Tree bercabang ratusan bukan Red-Black Tree?
3. **SQL & Index:** Untuk `WHERE tenant_id = $1 AND status = 'paid' ORDER BY created_at DESC LIMIT 20`, sebutkan urutan kolom *Composite Index* terbaik dan jelaskan kenapa `OFFSET 50000` menjadi lambat.
4. **Bedah Race Condition ACID & Migrasi:** Jelaskan bagaimana 2 request paralel `Read Committed` yang membaca saldo -> mengecek di app -> baru `UPDATE` bisa membuat saldo minus, sebutkan 2 cara menutupnya, dan jelaskan urutan 3 tahap *Expand-and-Contract* agar rename kolom tidak menjatuhkan server.
5. **Shell & Parsing Aman:** Kenapa `split(",")` manual gagal saat mem-parsing file CSV, dan kenapa kita tidak boleh memakai Regex bersarang rumit untuk mem-parsing HTML/JSON?
6. **Latihan Rekonstruksi (`Hari +14`, 20 menit, mulai dari file kosong):** Bangun Topological Sort pendeteksi siklus (`O(V + E)`) ATAU Hash Table *linear probing* dari nol.
