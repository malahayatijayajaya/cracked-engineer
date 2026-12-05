# Sorting, Graph, Dynamic Programming & NP-Completeness

- **ID Topik:** `cs-algorithms-sorting-graphs-dp` | **Domain:** `01-computer-science` | **Tier:** Intermediate (Tier 2)
- **Prasyarat:** `cs-recursion-and-trees`, `cs-data-structures-hash-tables`

---

## 1. Tujuan Belajar

1. **Implementasi:** Menulis *MergeSort*, *QuickSort*, penelusuran graph (**BFS** jarak terpendek tanpa bobot, **DFS**, **Topological Sort** DAG, dan **Dijkstra**).
2. **Terapkan:** Memecah masalah optimasi berulang dengan *Dynamic Programming* (mencatat hasil sub-masalah agar tidak dihitung dua kali).
3. **Kenali Batasnya:** Tahu kapan sebuah masalah tergolong **NP-Hard** sehingga arsitek harus memilih *heuristic*/pendekatan praktis daripada mencari solusi sempurna yang butuh waktu ribuan tahun.

---

## 2. Analogi & Mental Model

- **MergeSort vs QuickSort:** *MergeSort* membelah daftar jadi dua, mengurutkan, lalu menggabungkan rapi ($O(n \log n)$ stabil—dipakai juga untuk mengurutkan file raksasa di disk!). *QuickSort* memilih poros (*pivot*) lalu memisahkan kecil-besar di tempat (*in-place*, ramah CPU cache).
- **Graph ($G = (V, E)$) = Peta Kota / Peta Ketergantungan:**
  - Gunakan **Adjacency List** ($O(V + E)$), jangan tabel matriks $O(V^2)$, karena peta jalan maupun ketergantungan modul di dunia nyata jarang terhubung semua ke semua.
  - **DAG (*Directed Acyclic Graph*):** Peta ketergantungan tanpa lingkaran! Dipakai oleh `npm`, migrasi database, dan **script `validate.mjs` di repo ini** untuk memastikan syarat belajar tidak berputar-putar tanpa akhir.
- **Dynamic Programming (DP):** Bukan sihir—cukup *"ingat hasil langkah kecil sebelumnya dalam tabel supaya tidak menghitung masalah yang sama berulang kali"*.

---

## 3. Contoh Praktis: Topological Sort Anti-Siklus (Python)

```python
from collections import deque

def urutkan_dag(nodes: list[str], syarat: dict[str, list[str]]) -> list[str]:
    derajat_masuk = {n: 0 for n in nodes}
    graf: dict[str, list[str]] = {n: [] for n in nodes}
    for n, prereqs in syarat.items():
        for p in prereqs:
            graf[p].append(n)
            derajat_masuk[n] += 1

    antrean = deque([n for n, d in derajat_masuk.items() if d == 0])
    urutan: list[str] = []
    while antrean:
        kini = antrean.popleft()
        urutan.append(kini)
        for berikut in graf[kini]:
            derajat_masuk[berikut] -= 1
            if derajat_masuk[berikut] == 0:
                antrean.append(berikut)
    if len(urutan) != len(nodes):
        raise ValueError("Ada ketergantungan melingkar (cycle)!")
    return urutan
```

---

## 4. Jembatan ke Dunia Software Architect

- **Arsitektur Modul (`arch-modular-monolith-ddd-patterns`):** Modul A dan B tidak boleh saling mengimpor melingkar (*circular dependency*).
- **Query Planner Database (`db-indexing-and-query-optimization`):** Menentukan urutan `JOIN` optimal di antara banyak tabel adalah masalah NP-Hard—database memakai DP untuk join kecil dan heuristik untuk join besar.

---

## 5. Sumber & Lisensi

- *Rujukan algoritma:* `coding-interview-university` (`CC-BY-SA-4.0`) & `trekhleb/javascript-algorithms` (`MIT`).
- *Analogi & implementasi:* Engineering Academy (`MIT`).
