export function starts(open: number, close: number, duration: number, step: number,
                       gap: number, busy: readonly (readonly [number, number])[]): number[] {
  if (open >= close || duration <= 0 || step <= 0 || gap < 0 ||
      busy.some(([a, b]) => a >= b)) {
    throw new RangeError('Invalid scheduling parameters')
  }

  const result: number[] = []
  for (let t = open; t + duration <= close; t += step) {
    if (!busy.some(([a, b]) => a - gap < t + duration && b + gap > t)) {
      result.push(t)
    }
  }
  return result
}
