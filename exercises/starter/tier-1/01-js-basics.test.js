import test from "node:test";
import assert from "node:assert/strict";
import { sapaPelajar, hitungHargaDiskon, totalBelanjaPerUser } from "./01-js-basics.js";

test("Langkah 1 (Contoh lulus): sapaPelajar merapikan spasi dan menangani string kosong", () => {
  assert.equal(sapaPelajar("  Budi "), "Halo, Budi!");
  assert.equal(sapaPelajar(""), "Halo, Teman!");
});

test("Langkah 2 (Kerjakan): hitungHargaDiskon menghitung potongan dan menolak angka aneh", () => {
  assert.equal(hitungHargaDiskon(10000, 0), 10000);
  assert.equal(hitungHargaDiskon(10000, 25), 7500);
  assert.throws(() => hitungHargaDiskon(-500, 10), /Input tidak valid/);
  assert.throws(() => hitungHargaDiskon(10000, 120), /Input tidak valid/);
});

test("Langkah 3 (Kerjakan): totalBelanjaPerUser menjumlahkan transaksi per user secara aman", () => {
  const input = [
    { user: "sari", total: 15000 },
    { user: "budi", total: 20000 },
    { user: "sari", total: 5000 },
  ];
  const hasil = totalBelanjaPerUser(input);
  assert.ok(hasil instanceof Map, "Gunakan Map sebagai hasil");
  assert.equal(hasil.get("sari"), 20000);
  assert.equal(hasil.get("budi"), 20000);
  assert.equal(input.length, 3);
});
