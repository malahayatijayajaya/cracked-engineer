import test from "node:test";
import assert from "node:assert/strict";
import { RingQueue } from "./01-ring-buffer.js";

test("Langkah 1 (Contoh lulus): RingQueue menolak kapasitas tidak valid dan mulai kosong", () => {
  assert.throws(() => new RingQueue(0), RangeError);
  assert.throws(() => new RingQueue(2.5), RangeError);

  const q = new RingQueue(3);
  assert.equal(q.size, 0);
  assert.equal(q.isEmpty(), true);
  assert.equal(q.isFull(), false);
});

test("Langkah 2 (Kerjakan): enqueue menambah elemen dan menolak saat kapasitas penuh", () => {
  const q = new RingQueue(2);
  assert.equal(q.enqueue("job-1"), 1);
  assert.equal(q.enqueue("job-2"), 2);
  assert.equal(q.isFull(), true);
  assert.throws(() => q.enqueue("job-3"), /Queue penuh/);
});

test("Langkah 3 (Kerjakan): dequeue menjaga urutan FIFO dan memutar slot tanpa geser array", () => {
  const q = new RingQueue(3);
  assert.equal(q.dequeue(), undefined);

  q.enqueue("A");
  q.enqueue("B");
  assert.equal(q.dequeue(), "A");

  q.enqueue("C");
  q.enqueue("D"); // harus memutar kembali ke slot indeks 0 yang sudah kosong
  assert.equal(q.isFull(), true);

  assert.equal(q.dequeue(), "B");
  assert.equal(q.dequeue(), "C");
  assert.equal(q.dequeue(), "D");
  assert.equal(q.isEmpty(), true);
  assert.equal(q.dequeue(), undefined);
});
