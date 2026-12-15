export function starts(open: number, close: number, duration: number, step: number,
                       gap: number, busy: readonly (readonly [number, number])[],
                       notBefore: number = open, notAfter: number = close,
                       limit?: number): number[] {
  if (open >= close || duration <= 0 || step <= 0 || gap < 0 ||
      busy.some(([a, b]) => a >= b) ||
      (limit !== undefined && (!Number.isSafeInteger(limit) || limit < 0))) {
    throw new RangeError('Invalid scheduling parameters')
  }

  const result: number[] = []
  if (limit === 0) return result
  const first = open + Math.max(0, Math.ceil((notBefore - open) / step)) * step
  for (let t = first; t <= notAfter && t + duration <= close; t += step) {
    if (!busy.some(([a, b]) => a - gap < t + duration && b + gap > t)) {
      result.push(t)
      if (result.length === limit) break
    }
  }
  return result
}
