/** Shuffle the same way every time for the same seed, so the server and browser agree. */
export function shuffled<T>(items: readonly T[], seed: number): T[] {
  const result = [...items];
  let value = (seed * 2654435761) >>> 0 || 1;
  for (let i = result.length - 1; i > 0; i--) {
    value ^= value << 13;
    value ^= value >>> 17;
    value ^= value << 5;
    value >>>= 0;
    const j = value % (i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
