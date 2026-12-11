const WORDS_PER_MINUTE = 200;

/** Minutes it takes to read an article body, at least one. */
export function readingTimeMinutes(body: string): number {
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}
