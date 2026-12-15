export function starts(open: number, close: number, duration: number, step: number,
                       gap: number, busy: readonly (readonly [number, number])[],
                       notBefore: number = open, notAfter: number = close,
                       limit?: number, skip: number = 0): number[] {
  if (![open, close, duration, step, gap, notBefore, notAfter].every(Number.isFinite) ||
      open >= close || duration <= 0 || step <= 0 || gap < 0 ||
      busy.some(([a, b]) => !Number.isFinite(a) || !Number.isFinite(b) || a >= b) ||
      (limit !== undefined && (!Number.isSafeInteger(limit) || limit < 0)) ||
      !Number.isSafeInteger(skip) || skip < 0) {
    throw new RangeError('Invalid scheduling parameters')
  }

  const result: number[] = []
  if (limit === 0) return result
  const first = open + Math.max(0, Math.ceil((notBefore - open) / step)) * step
  for (let t = first; t <= notAfter && t + duration <= close; t += step) {
    if (!busy.some(([a, b]) => a - gap < t + duration && b + gap > t)) {
      if (skip > 0) {
        skip--
        continue
      }
      result.push(t)
      if (result.length === limit) break
    }
  }
  return result
}
