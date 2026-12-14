export function starts(open: number, close: number, duration: number, step: number,
                       gap: number, busy: readonly (readonly [number, number])[],
                       notBefore: number = open, notAfter: number = close): number[] {
  if (open >= close || duration <= 0 || step <= 0 || gap < 0 ||
      busy.some(([a, b]) => a >= b)) {
    throw new RangeError('Invalid scheduling parameters')
  }

  const result: number[] = []
  const first = open + Math.max(0, Math.ceil((notBefore - open) / step)) * step
  for (let t = first; t <= notAfter && t + duration <= close; t += step) {
    if (!busy.some(([a, b]) => a - gap < t + duration && b + gap > t)) {
      result.push(t)
    }
  }
  return result
}
