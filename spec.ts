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

test('threshold_grid', () => {
  assert.deepEqual(starts(7, 69, 10, 10, 0, [], 18), [27, 37, 47, 57])
  const busy = [[40, 42], [35, 38]] as const
  const original = busy.map(([a, b]) => [a, b])
  assert.deepEqual(starts(7, 69, 10, 10, 5, busy, 18), [47, 57])
  assert.deepEqual(busy, original)
  assert.deepEqual(starts(7, 69, 10, 10, 5, busy, -10), [7, 17, 47, 57])
  assert.deepEqual(starts(7, 69, 10, 10, 5, busy), [7, 17, 47, 57])
})

test('threshold_exact', () => {
  assert.deepEqual(starts(0, 60, 15, 15, 0, [], 30), [30, 45])
  assert.deepEqual(starts(0, 60, 15, 15, 0, [], 45), [45])
  assert.deepEqual(starts(0, 60, 15, 15, 5, [[10, 25]], 30), [30, 45])
  assert.deepEqual(starts(0, 60, 15, 15, 0, [], 0), [0, 15, 30, 45])
})

test('threshold_late', () => {
  assert.deepEqual(starts(0, 60, 15, 15, 0, [], 46), [])
  assert.deepEqual(starts(0, 60, 15, 15, 0, [], 60), [])
  assert.deepEqual(starts(0, 60, 15, 15, 0, [], 90), [])
  assert.deepEqual(starts(0, 60, 15, 15, 5, [[30, 41]], 45), [])
  assert.throws(() => starts(60, 60, 10, 15, 0, [], 90), RangeError)
  assert.throws(() => starts(61, 60, 10, 15, 0, [], 90), RangeError)
  assert.throws(() => starts(0, 60, 0, 15, 0, [], 90), RangeError)
  assert.throws(() => starts(0, 60, -1, 15, 0, [], 90), RangeError)
  assert.throws(() => starts(0, 60, 61, 0, 0, [], 90), RangeError)
  assert.throws(() => starts(0, 60, 61, -1, 0, [], 90), RangeError)
  assert.throws(() => starts(0, 60, 61, 15, -1, [], 90), RangeError)
  assert.throws(() => starts(0, 60, 61, 15, 0, [[10, 20], [70, 70]], 90), RangeError)
  assert.throws(() => starts(0, 60, 61, 15, 0, [[20, 10]], 90), RangeError)
})

test('latest_exact', () => {
  assert.deepEqual(starts(0, 60, 15, 15, 0, [], 15, 30), [15, 30])
  assert.deepEqual(starts(0, 60, 15, 15, 0, [], 30, 30), [30])
  assert.deepEqual(starts(0, 60, 15, 15, 0, [], undefined, 0), [0])
  assert.deepEqual(starts(0, 60, 15, 15, 0, [], 30, 90), [30, 45])
  assert.deepEqual(starts(0, 60, 15, 15, 0, []), [0, 15, 30, 45])
})

test('latest_grid', () => {
  assert.deepEqual(starts(7, 109, 10, 10, 0, [], 18, 69), [27, 37, 47, 57, 67])
  const busy = [[40, 54]] as const
  const original = busy.map(([a, b]) => [a, b])
  assert.deepEqual(starts(7, 109, 10, 10, 5, busy, 18, 69), [67])
  assert.deepEqual(starts(7, 109, 10, 10, 5, [[42, 52]], 18, 69), [27, 57, 67])
  assert.deepEqual(starts(7, 109, 10, 10, 0, [], 18, 26), [])
  assert.deepEqual(busy, original)
})

test('latest_empty', () => {
  assert.deepEqual(starts(0, 60, 15, 15, 0, [], 30, 15), [])
  assert.deepEqual(starts(7, 69, 10, 10, 0, [], -10, 6), [])
  assert.throws(() => starts(60, 60, 10, 15, 0, [], 30, 15), RangeError)
  assert.throws(() => starts(61, 60, 10, 15, 0, [], 30, 15), RangeError)
  assert.throws(() => starts(0, 60, 0, 15, 0, [], 30, 15), RangeError)
  assert.throws(() => starts(0, 60, -1, 15, 0, [], 30, 15), RangeError)
  assert.throws(() => starts(0, 60, 15, 0, 0, [], 30, 15), RangeError)
  assert.throws(() => starts(0, 60, 15, -1, 0, [], 30, 15), RangeError)
  assert.throws(() => starts(0, 60, 15, 15, -1, [], 30, 15), RangeError)
  assert.throws(() => starts(0, 60, 15, 15, 0, [[10, 20], [70, 70]], 30, 15), RangeError)
  assert.throws(() => starts(0, 60, 15, 15, 0, [[20, 10]], -10, -1), RangeError)
})

test('limit_free', () => {
  const busy = [[42, 52]] as const
  const original = busy.map(([a, b]) => [a, b])
  assert.deepEqual(starts(7, 109, 10, 10, 5, busy, 18, 69, 2), [27, 57])
  assert.deepEqual(starts(7, 109, 10, 10, 5, busy, 28, 89, 1), [57])
  assert.deepEqual(starts(7, 109, 10, 10, 5, busy, 18, 69, 5), [27, 57, 67])
  assert.deepEqual(starts(0, 60, 15, 15, 0, [], undefined, undefined, 2), [0, 15])
  assert.deepEqual(starts(0, 60, 15, 15, 0, [], 0, 60, Number.MAX_SAFE_INTEGER), [0, 15, 30, 45])
  assert.deepEqual(starts(0, 60, 15, 15, 0, [], 0, 60, undefined), [0, 15, 30, 45])
  assert.deepEqual(starts(0, 60, 15, 15, 0, [[0, 60]], 0, 60, 1), [])
  assert.deepEqual(busy, original)
})

test('limit_zero', () => {
  assert.deepEqual(starts(0, 60, 15, 15, 0, [], 0, 60, 0), [])
  assert.deepEqual(starts(7, 109, 10, 10, 5, [[42, 52]], 18, 69, 0), [])
  assert.throws(() => starts(60, 60, 10, 15, 0, [], 0, 60, 0), RangeError)
  assert.throws(() => starts(61, 60, 10, 15, 0, [], 0, 60, 0), RangeError)
  assert.throws(() => starts(0, 60, 0, 15, 0, [], 0, 60, 0), RangeError)
  assert.throws(() => starts(0, 60, -1, 15, 0, [], 0, 60, 0), RangeError)
  assert.throws(() => starts(0, 60, 15, 0, 0, [], 0, 60, 0), RangeError)
  assert.throws(() => starts(0, 60, 15, -1, 0, [], 0, 60, 0), RangeError)
  assert.throws(() => starts(0, 60, 15, 15, -1, [], 0, 60, 0), RangeError)
  assert.throws(() => starts(0, 60, 15, 15, 0, [[10, 20], [70, 70]], 0, 60, 0), RangeError)
  assert.throws(() => starts(0, 60, 15, 15, 0, [[20, 10]], 30, 15, 0), RangeError)
})

test('limit_invalid', () => {
  for (const limit of [-1, 0.5, 1.5, NaN, Infinity, -Infinity, Number.MAX_SAFE_INTEGER + 1]) {
    assert.throws(() => starts(0, 60, 15, 15, 0, [], 0, 60, limit), RangeError)
    assert.throws(() => starts(0, 60, 15, 15, 0, [], 30, 15, limit), RangeError)
  }
})

test('skip_free', () => {
  const busy = [[42, 52]] as const
  assert.deepEqual(starts(7, 109, 10, 10, 5, busy, 18, 89, 2, 2), [67, 77])
  assert.deepEqual(starts(7, 109, 10, 10, 5, busy, 18, 69, undefined, 1), [57, 67])
  assert.deepEqual(starts(7, 109, 10, 10, 5, busy, 18, 69, 2, 3), [])
  assert.deepEqual(starts(7, 109, 10, 10, 5, busy, 18, 69, 1, Number.MAX_SAFE_INTEGER), [])
})

test('skip_invalid', () => {
  for (const skip of [-1, 0.5, 1.5, NaN, Infinity, -Infinity, Number.MAX_SAFE_INTEGER + 1]) {
    assert.throws(() => starts(0, 60, 15, 15, 0, [], 0, 60, 0, skip), RangeError)
    assert.throws(() => starts(0, 60, 15, 15, 0, [], 0, 60, undefined, skip), RangeError)
  }
})

test('finite_search', () => {
  for (const index of [0, 1, 2, 3, 4, 6, 7] as const) {
    for (const value of [NaN, Infinity, -Infinity]) {
      const args: Parameters<typeof starts> = [0, 60, 15, 15, 0, [], 0, 60, 0]
      args[index] = value
      assert.throws(() => starts(...args), RangeError)
    }
  }
})

test('finite_busy', () => {
  for (const value of [NaN, Infinity, -Infinity]) {
    assert.throws(() => starts(0, 60, 15, 15, 0, [[10, 20], [value, 40]], 0, 60, 0), RangeError)
    assert.throws(() => starts(0, 60, 15, 15, 0, [[10, 20], [30, value]], 0, 60, 0), RangeError)
  }
})
