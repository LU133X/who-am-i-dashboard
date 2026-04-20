import type { InsightReport, QuizResult, StoredResult, TraitScores } from "../types/domain";

function getTopTraits(traits: TraitScores, count: number = 2): string[] {
  return Object.entries(traits)
    .sort((a, b) => b[1] - a[1])
    .slice(0, count)
    .map(([name]) => name);
}


export function generateInsights(results: (QuizResult | StoredResult)[]): InsightReport {
  if (results.length === 0) {
    return {
      dominantArchetype: "Unformed",
      dominantTraits: [],
      balancedTraits: [],
      conflictAreas: [],
      summary: "No pattern yet. Your first quiz reveals the mirror.",
    };
  }

  const archetypeMap = new Map<string, number>();
  const traitAccumulator: TraitScores = {
    leadership: 0,
    impulsiveness: 0,
    intelligence: 0,
    empathy: 0,
    discipline: 0,
    loyalty: 0,
    ambition: 0,
  };

  results.forEach((result) => {
    const character = result.character;
    archetypeMap.set(character.archetype, (archetypeMap.get(character.archetype) ?? 0) + 1);
    
    // تجميع السمات
    Object.entries(character.traits).forEach(([trait, value]) => {
      traitAccumulator[trait as keyof TraitScores] += value;
    });
  });

  // حساب المتوسط
  const avgTraits: TraitScores = { ...traitAccumulator };
  Object.keys(avgTraits).forEach((key) => {
    avgTraits[key as keyof TraitScores] /= results.length;
  });

  const dominantArchetype =
    Array.from(archetypeMap.entries()).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "Undefined";

  const dominantTraits = getTopTraits(avgTraits, 3);
  const balancedTraits = Object.entries(avgTraits)
    .filter(([_, value]) => value >= 6 && value <= 8)
    .map(([name]) => name);

  const conflictAreas: string[] = [];
  if (avgTraits.impulsiveness > 7 && avgTraits.discipline > 7) {
    conflictAreas.push("Impulse meets Control");
  }
  if (avgTraits.ambition > 8 && avgTraits.empathy > 7) {
    conflictAreas.push("Ambition meets Compassion");
  }
  if (avgTraits.leadership > 8 && avgTraits.loyalty < 5) {
    conflictAreas.push("Leader without deep Loyalty");
  }

  const summary = `You lean toward ${dominantTraits[0] ?? "balanced"} decisions with ${
    dominantArchetype
  } tendencies.`;

  return {
    dominantArchetype,
    dominantTraits,
    balancedTraits,
    conflictAreas,
    summary,
  };
}

export function generateSingleInsight(result: QuizResult | StoredResult): InsightReport {
  return generateInsights([result]);
}