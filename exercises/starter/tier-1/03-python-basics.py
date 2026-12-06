"""
Tier 1 Guided Starter — Python Dasar
Jalankan di terminal (jika Python 3 terpasang): python exercises/starter/tier-1/03-python-basics.py
Jika belum memasang Python lokal, salin dan uji isinya di REPL Pyodide / Python online di browser.
"""


def sapa_pelajar(nama: str) -> str:
    """Contoh lulus: merapikan nama dan memberi fallback jika kosong."""
    bersih = nama.strip()
    if not bersih:
        return "Halo, Teman!"
    return f"Halo, {bersih}!"


def tambah_tag_aman(tag: str, daftar_tag: list[str] | None = None) -> list[str]:
    """
    Langkah 2 (Contoh aman — amati kenapa None dipakai):
    Jangan pernah pakai daftar_tag=[] sebagai default argumen karena
    list tersebut akan bocor dan dipakai bersama antar pemanggilan!
    """
    hasil = list(daftar_tag) if daftar_tag is not None else []
    hasil.append(tag)
    return hasil


def hitung_rata_rata(angka: list[float]) -> float:
    """
    TODO: Kembalikan nilai rata-rata dari list angka.
    Jika list kosong, lempar ValueError("Daftar angka tidak boleh kosong").
    """
    raise NotImplementedError("Lengkapi fungsi hitung_rata_rata")


if __name__ == "__main__":
    assert sapa_pelajar("  Dina ") == "Halo, Dina!"
    assert sapa_pelajar("   ") == "Halo, Teman!"

    tag_1 = tambah_tag_aman("python")
    tag_2 = tambah_tag_aman("sql")
    assert tag_1 == ["python"]
    assert tag_2 == ["sql"]  # memastikan tidak bocor antar pemanggilan!

    print("Langkah 1 & 2 lulus! Sekarang lengkapi hitung_rata_rata lalu hapus komentar assert di bawah untuk mengujinya:")
    # assert hitung_rata_rata([80, 90, 100]) == 90.0
