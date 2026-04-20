// src/engine/WhoAmIEngine.ts

export interface TraitScores {
  leadership: number;
  impulsiveness: number;
  intelligence: number;
  empathy: number;
  discipline: number;
  loyalty: number;
  ambition: number;
}

export interface Character {
  name: string;
  archetype: string;
  description: string;
  traits: TraitScores;
  image?: string;
}

export interface WorkData {
  workId: string;
  title: string;
  category: string;
  icon?: string;
  author?: string;
  traitWeights: Partial<TraitScores>;
  characters: Character[];
  questions: Question[];
}

export interface Question {
  id: number;
  text: string;
  weight: number;
  options: Option[];
}

export interface Option {
  text: string;
  traits: Partial<TraitScores>;
}

export interface Answer {
  questionId: number;
  text: string;
  selectedOption: string;
  traits: Partial<TraitScores>;
  timestamp: number;
}

export interface QuizResult {
  character: {
    name: string;
    image: string | null;
    traits: TraitScores;
    archetype: string;
  };
  score: number;
  matchPercent: number;    // ← أضف هذا السطر
  confidence: number;
  archetype: string;
  archetypeScore: number;
  conflict: number;
  clarity: number;
  description: string;
  shareText: string;
  secondary?: { name: string; score: number };
  others?: { name: string; score: number }[];
  hybrid?: { with: string; score: number; message: string };
}
export class WhoAmIEngine {
  private traitWeights: Partial<TraitScores>;
  private config: { temperature: number; enableLogging: boolean };
  private normalizedCharacters: any[];

  constructor(workData: WorkData, config: { temperature?: number; enableLogging?: boolean } = {}) {
    this.traitWeights = workData.traitWeights || {};
    this.config = {
      temperature: config.temperature || 1.2,
      enableLogging: config.enableLogging !== false,
    };
    this.normalizedCharacters = this.preNormalizeCharacters(workData.characters);
  }

  private preNormalizeCharacters(characters: Character[]) {
    return characters.map(char => {
      const values = Object.values(char.traits);
      const maxVal = Math.max(...values);
      const normalizedTraits: Partial<TraitScores> = {};
      for (const [trait, val] of Object.entries(char.traits)) {
        normalizedTraits[trait as keyof TraitScores] = val / maxVal;
      }
      return { ...char, normalizedTraits };
    });
  }

  private seededRandom(answers: Answer[]): number {
    const hash = answers.map(a => JSON.stringify(a)).join('|');
    let seed = 0;
    for (let i = 0; i < hash.length; i++) {
      seed = ((seed << 5) - seed) + hash.charCodeAt(i);
      seed |= 0;
    }
    return (Math.abs(seed) % 10000) / 10000;
  }

  private softmaxNormalize(traits: Record<string, number>): Record<string, number> {
    const values = Object.values(traits);
    const maxVal = Math.max(...values);
    const expValues: Record<string, number> = {};
    let sumExp = 0;
    for (const [key, val] of Object.entries(traits)) {
      const expVal = Math.exp(val - maxVal);
      expValues[key] = expVal;
      sumExp += expVal;
    }
    const normalized: Record<string, number> = {};
    for (const [key, expVal] of Object.entries(expValues)) {
      normalized[key] = expVal / sumExp;
    }
    return normalized;
  }

  private conflictScore(traits: Record<string, number>): number {
    const values = Object.values(traits);
    const n = values.length;
    const mean = values.reduce((a, b) => a + b, 0) / n;
    const variance = values.reduce((sum, v) => sum + (v - mean) ** 2, 0) / n;
    let entropy = 0;
    for (const v of values) {
      if (v > 0) {
        entropy -= v * Math.log(v + 0.0001);
      }
    }
    entropy = entropy / Math.log(n);
    const sorted = [...values].sort((a, b) => a - b);
    const gap = sorted[n - 1] - sorted[0];
    const bimodality = Math.min(gap * 0.5, 1);
    return (variance * 0.4) + (entropy * 0.4) + (bimodality * 0.2);
  }

  private cosineSimilarity(rawUser: Record<string, number>, rawCharacter: Record<string, number>): number {
    let dot = 0, magUser = 0, magChar = 0;
    for (const trait in rawUser) {
      const u = rawUser[trait] || 0;
      const c = rawCharacter[trait] || 0;
      const weight = this.traitWeights[trait as keyof TraitScores] || 1;
      dot += u * c * weight;
      magUser += u * u * weight;
      magChar += c * c * weight;
    }
    return dot / (Math.sqrt(magUser) * Math.sqrt(magChar) || 1);
  }

  private detectArchetype(traits: Record<string, number>): { name: string; score: number } {
    const ARCHETYPES: Record<string, { traits: string[]; weights: Record<string, number> }> = {
      leader: { traits: ["leadership", "discipline"], weights: { leadership: 1.2, discipline: 0.8 } },
      thinker: { traits: ["intelligence"], weights: { intelligence: 1.0 } },
      rebel: { traits: ["impulsiveness", "ambition"], weights: { impulsiveness: 1.0, ambition: 1.0 } },
      protector: { traits: ["empathy", "loyalty"], weights: { empathy: 1.1, loyalty: 0.9 } }
    };
    const scores: Record<string, number> = {};
    for (const [type, archConfig] of Object.entries(ARCHETYPES)) {
      let sum = 0, totalWeight = 0;
      archConfig.traits.forEach(trait => {
        const weight = archConfig.weights[trait] || 1;
        sum += (traits[trait] || 0) * weight;
        totalWeight += weight;
      });
      scores[type] = sum / totalWeight;
    }
    const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
    return { name: sorted[0][0], score: sorted[0][1] };
  }

 runQuiz(answers: Answer[], _meta: {
    responseTimes?: number[];
    changesCount?: number;
    perTraitTimes?: Record<string, number[]>;
    avgTime?: number;
    totalTime?: number;
  } = {}): QuizResult {
    // Collect raw traits
    const rawTraits: Record<string, number> = {};
    for (const ans of answers) {
      for (const [trait, val] of Object.entries(ans.traits)) {
        const weight = this.traitWeights[trait as keyof TraitScores] || 1;
        rawTraits[trait] = (rawTraits[trait] || 0) + val * weight;
      }
    }

    // Normalize
    let normalizedTraits = this.softmaxNormalize(rawTraits);
    const conflict = this.conflictScore(normalizedTraits);
    const userArchetype = this.detectArchetype(normalizedTraits);
    const clarity = 1 - conflict;
    const randomSeed = this.seededRandom(answers);

    // Calculate scores for each character
    const scores: Record<string, number> = {};
    for (const char of this.normalizedCharacters) {
      const cosine = this.cosineSimilarity(rawTraits, char.traits);

      // Real archetype similarity: compare user's dominant archetype to the character's archetype.
      // Uses the user's archetype score (0..1) when archetypes match; otherwise scales by how
      // closely the character's traits resemble that archetype family.
      const charArchetype = this.detectArchetype(char.traits as Record<string, number>);
      const archSim = charArchetype.name === userArchetype.name
        ? Math.min(1, (userArchetype.score + charArchetype.score) / 2 + 0.1)
        : Math.max(0, charArchetype.score * userArchetype.score);

      const weights = { cosine: 0.55, archSim: 0.35, random: 0.1 };
      const rawScore = weights.cosine * cosine + weights.archSim * archSim + weights.random * randomSeed;
      const calibratedScore = 1 / (1 + Math.exp(-rawScore * this.config.temperature));
      scores[char.name] = calibratedScore;
    }

    // Get top result
    const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
    const primaryCharacter = this.normalizedCharacters.find((c: any) => c.name === sorted[0][0]);
    const topScore = Math.round(sorted[0][1] * 100);
    
    // Calculate confidence
    const gap = sorted[0][1] - (sorted[1]?.[1] || 0);
    const confidence = Math.min(100, Math.max(0, Math.round(gap * 100 * (1 - conflict * 0.4))));

    // Generate description
    const description = `أنت ${primaryCharacter.name} — ${primaryCharacter.description}`;

    const result: QuizResult = {
      character: {
        name: primaryCharacter.name,
        image: primaryCharacter.image || null,
        traits: primaryCharacter.traits,
        archetype: primaryCharacter.archetype
      },
      score: topScore,
      matchPercent: topScore,
      confidence: confidence,
      archetype: userArchetype.name,
      archetypeScore: Math.round(userArchetype.score * 100),
      conflict: Math.round(conflict * 100),
      clarity: Math.round(clarity * 100),
      description: description,
      shareText: `🎭 أنا ${primaryCharacter.name} بنسبة ${topScore}%!\n\n${description}\n\n✨ اختبر شخصيتك على Who Am I`
    };

    if (sorted[1] && sorted[1][1] > 0.7) {
      result.secondary = { name: sorted[1][0], score: Math.round(sorted[1][1] * 100) };
    }

    if (conflict > 0.55 && result.secondary) {
      result.hybrid = {
        with: result.secondary.name,
        score: result.secondary.score,
        message: "🔥 أنت مزيج فريد من شخصيتين!"
      };
    }

    return result;
  }
}

export default WhoAmIEngine;