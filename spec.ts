import test from 'node:test'
import assert from 'node:assert/strict'
import { starts } from './slots.ts'

test('occupied', () => {
  assert.deepEqual(starts(0, 60, 30, 15, 0, [[0, 60]]), [])
})

test('grid', () => {
  assert.deepEqual(starts(7, 69, 10, 10, 0, [[20, 32]]), [7, 37, 47, 57])
})

test('boundary', () => {
  assert.deepEqual(starts(0, 60, 15, 15, 0, [[15, 45]]), [0, 45])
  assert.deepEqual(starts(0, 60, 60, 15, 5, []), [0])
  assert.deepEqual(starts(0, 60, 61, 15, 0, []), [])
})

test('buffer', () => {
  const busy = [[50, 65], [-10, -1], [35, 55], [40, 45], [35, 55], [103, 110]] as const
  const original = busy.map(([a, b]) => [a, b])
  assert.deepEqual(starts(0, 101, 10, 5, 5, busy), [5, 10, 15, 20, 70, 75, 80, 85])
  assert.deepEqual(busy, original)
})

test('invalid', () => {
  assert.throws(() => starts(60, 60, 10, 15, 0, []), RangeError)
  assert.throws(() => starts(61, 60, 10, 15, 0, []), RangeError)
  assert.throws(() => starts(0, 60, 0, 15, 0, []), RangeError)
  assert.throws(() => starts(0, 60, -1, 15, 0, []), RangeError)
  assert.throws(() => starts(0, 60, 61, 0, 0, []), RangeError)
  assert.throws(() => starts(0, 60, 61, -1, 0, []), RangeError)
  assert.throws(() => starts(0, 60, 61, 15, -1, []), RangeError)
  assert.throws(() => starts(0, 60, 61, 15, 0, [[10, 20], [70, 70]]), RangeError)
  assert.throws(() => starts(0, 60, 61, 15, 0, [[20, 10]]), RangeError)
})
