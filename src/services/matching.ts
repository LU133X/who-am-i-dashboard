import type { TraitScores } from "../types/domain";

/**
 * Calculate soul match percentage between two users based on trait similarity.
 * Uses cosine-like distance normalized to 0–100.
 */
export function calculateSoulMatch(
  traitsA: TraitScores,
  traitsB: TraitScores
): number {
  const keys: (keyof TraitScores)[] = [
    "leadership",
    "impulsiveness",
    "intelligence",
    "empathy",
    "discipline",
    "loyalty",
    "ambition",
  ];

  let dotProduct = 0;
  let magA = 0;
  let magB = 0;

  for (const key of keys) {
    const a = traitsA[key] ?? 0;
    const b = traitsB[key] ?? 0;
    dotProduct += a * b;
    magA += a * a;
    magB += b * b;
  }

  if (magA === 0 || magB === 0) return 0;

  const cosineSimilarity = dotProduct / (Math.sqrt(magA) * Math.sqrt(magB));
  return Math.round(cosineSimilarity * 100);
}

/**
 * Get average traits from an array of quiz result trait objects.
 */
export function averageTraits(traitsList: TraitScores[]): TraitScores {
  if (traitsList.length === 0) {
    return {
      leadership: 0,
      impulsiveness: 0,
      intelligence: 0,
      empathy: 0,
      discipline: 0,
      loyalty: 0,
      ambition: 0,
    };
  }

  const keys: (keyof TraitScores)[] = [
    "leadership",
    "impulsiveness",
    "intelligence",
    "empathy",
    "discipline",
    "loyalty",
    "ambition",
  ];

  const sum: TraitScores = {
    leadership: 0,
    impulsiveness: 0,
    intelligence: 0,
    empathy: 0,
    discipline: 0,
    loyalty: 0,
    ambition: 0,
  };

  for (const t of traitsList) {
    for (const k of keys) {
      sum[k] += t[k] ?? 0;
    }
  }

  const avg: TraitScores = { ...sum };
  for (const k of keys) {
    avg[k] = Math.round(sum[k] / traitsList.length);
  }

  return avg;
}
