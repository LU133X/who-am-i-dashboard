// HarryPotterEngine.ts

export type TraitMap = Record<string, number>;

export interface AnswerOption {
  text: string;
  traits: TraitMap;
}

export interface Question {
  id: number;
  text: string;
  weight?: number;
  options: AnswerOption[];
}

export interface HouseProfile {
  name: string;
  archetype?: string;
  description: string;
  traits: TraitMap;
  image?: string;
}

// ✅ Type خاص بهاري بوتر
export interface HarryPotterWorkData {
  workId: string;
  title: string;
  category: string;
  icon?: string;
  traitWeights?: TraitMap;
  characters: HouseProfile[];
  questions: Question[];
}

interface AnalysisMatch {
  name: string;
  matchPercentage: number;
  description?: string;
}

export interface AnalysisResult {
  primary: {
    name: string;
    matchPercentage: number;
    description: string;
  };
  allMatches: Array<{
    name: string;
    matchPercentage: number;
  }>;
}

export class HarryPotterEngine {
  private readonly EPSILON = 1e-9;

  public analyze(answers: number[], workData: HarryPotterWorkData): AnalysisResult {
    const houses = workData.characters || [];
    const questions = workData.questions || [];
    const traitWeights = workData.traitWeights || {};

    if (!houses.length) {
      return {
        primary: {
          name: "Unknown",
          matchPercentage: 0,
          description: "",
        },
        allMatches: [],
      };
    }

    const traitKeys = this.collectTraitKeys(houses, questions, traitWeights);
    const rawTraits = this.calculateRawTraits(answers, questions, traitKeys);
    const weightedRawTraits = this.applyTraitWeights(rawTraits, traitWeights, traitKeys);
    const normalizedUserTraits = this.softmaxNormalize(weightedRawTraits, traitKeys);

    const normalizedHouses = houses.map((house) => ({
      house,
      normalizedTraits: this.softmaxNormalize(house.traits || {}, traitKeys),
    }));

    const conflictScore = this.calculateConflictScore(normalizedUserTraits, normalizedHouses, traitKeys);

    const similarities = normalizedHouses.map(({ house, normalizedTraits }) => ({
      house,
      similarity: this.cosineSimilarity(normalizedUserTraits, normalizedTraits, traitKeys),
    }));

    const adjustedScores = similarities.map(({ house, similarity }) => ({
      house,
      score: this.applyDynamicSCurve(similarity, conflictScore),
    }));

    const percentages = this.toPercentages(adjustedScores);
    const sorted = percentages.sort((a, b) => b.matchPercentage - a.matchPercentage);

    const primary = sorted[0];
    const primaryHouse = houses.find((h) => h.name === primary.name);

    return {
      primary: {
        name: primary.name,
        matchPercentage: primary.matchPercentage,
        description: primaryHouse?.description || "",
      },
      allMatches: sorted.map((item) => ({
        name: item.name,
        matchPercentage: item.matchPercentage,
      })),
    };
  }

  private collectTraitKeys(
    houses: HouseProfile[],
    questions: Question[],
    traitWeights: TraitMap
  ): string[] {
    const keys = new Set<string>();

    Object.keys(traitWeights || {}).forEach((key) => keys.add(key));

    houses.forEach((house) => {
      Object.keys(house.traits || {}).forEach((key) => keys.add(key));
    });

    questions.forEach((question) => {
      question.options?.forEach((option) => {
        Object.keys(option.traits || {}).forEach((key) => keys.add(key));
      });
    });

    return Array.from(keys);
  }

  private calculateRawTraits(
    answers: number[],
    questions: Question[],
    traitKeys: string[]
  ): TraitMap {
    const rawTraits: TraitMap = {};

    traitKeys.forEach((key) => {
      rawTraits[key] = 0;
    });

    questions.forEach((question, questionIndex) => {
      const answerIndex = answers[questionIndex];

      if (
        answerIndex === undefined ||
        answerIndex === null ||
        !question.options ||
        answerIndex < 0 ||
        answerIndex >= question.options.length
      ) {
        return;
      }

      const selectedOption = question.options[answerIndex];
      const questionWeight = question.weight ?? 1;

      Object.entries(selectedOption.traits || {}).forEach(([trait, value]) => {
        rawTraits[trait] = (rawTraits[trait] || 0) + value * questionWeight;
      });
    });

    return rawTraits;
  }

  private applyTraitWeights(
    rawTraits: TraitMap,
    traitWeights: TraitMap,
    traitKeys: string[]
  ): TraitMap {
    const weighted: TraitMap = {};

    traitKeys.forEach((trait) => {
      const baseValue = rawTraits[trait] || 0;
      const weight = traitWeights[trait] ?? 1;
      weighted[trait] = baseValue * weight;
    });

    return weighted;
  }

  private softmaxNormalize(traits: TraitMap, traitKeys: string[]): TraitMap {
    const values = traitKeys.map((key) => traits[key] || 0);
    const maxValue = Math.max(...values, 0);

    const exponentials = values.map((value) => Math.exp(value - maxValue));
    const sumExp = exponentials.reduce((sum, value) => sum + value, 0) || this.EPSILON;

    const normalized: TraitMap = {};
    traitKeys.forEach((key, index) => {
      normalized[key] = exponentials[index] / sumExp;
    });

    return normalized;
  }

  private calculateConflictScore(
    userTraits: TraitMap,
    normalizedHouses: Array<{ house: HouseProfile; normalizedTraits: TraitMap }>,
    traitKeys: string[]
  ): number {
    if (normalizedHouses.length < 2) {
      return 0;
    }

    const similarities: number[] = [];

    for (let i = 0; i < normalizedHouses.length; i++) {
      for (let j = i + 1; j < normalizedHouses.length; j++) {
        const simA = this.cosineSimilarity(
          userTraits,
          normalizedHouses[i].normalizedTraits,
          traitKeys
        );
        const simB = this.cosineSimilarity(
          userTraits,
          normalizedHouses[j].normalizedTraits,
          traitKeys
        );
        similarities.push(Math.abs(simA - simB));
      }
    }

    const avgDifference =
      similarities.reduce((sum, value) => sum + value, 0) /
      (similarities.length || 1);

    const conflictScore = 1 - avgDifference;

    return this.clamp(conflictScore, 0, 1);
  }

  private cosineSimilarity(a: TraitMap, b: TraitMap, traitKeys: string[]): number {
    let dotProduct = 0;
    let magnitudeA = 0;
    let magnitudeB = 0;

    traitKeys.forEach((key) => {
      const valueA = a[key] || 0;
      const valueB = b[key] || 0;

      dotProduct += valueA * valueB;
      magnitudeA += valueA * valueA;
      magnitudeB += valueB * valueB;
    });

    const denominator = Math.sqrt(magnitudeA) * Math.sqrt(magnitudeB);

    if (denominator <= this.EPSILON) {
      return 0;
    }

    return this.clamp(dotProduct / denominator, 0, 1);
  }

  private applyDynamicSCurve(similarity: number, conflictScore: number): number {
    const steepness = 8 + conflictScore * 8;
    const midpoint = 0.55 + conflictScore * 0.1;
    const score = 1 / (1 + Math.exp(-steepness * (similarity - midpoint)));

    return this.clamp(score, 0, 1);
  }

  private toPercentages(
    scores: Array<{ house: HouseProfile; score: number }>
  ): AnalysisMatch[] {
    const total = scores.reduce((sum, item) => sum + item.score, 0);

    if (total <= this.EPSILON) {
      const equalPercentage = Math.round((100 / scores.length) * 10) / 10;

      return scores.map(({ house }) => ({
        name: house.name,
        matchPercentage: equalPercentage,
        description: house.description,
      }));
    }

    const rawPercentages = scores.map(({ house, score }) => ({
      name: house.name,
      description: house.description,
      rawPercentage: (score / total) * 100,
    }));

    const rounded = rawPercentages.map((item) => ({
      ...item,
      matchPercentage: Math.round(item.rawPercentage * 10) / 10,
    }));

    let roundedTotal = rounded.reduce((sum, item) => sum + item.matchPercentage, 0);
    let diff = Math.round((100 - roundedTotal) * 10) / 10;

    if (Math.abs(diff) >= 0.1) {
      const sortedByRemainder = [...rawPercentages]
        .map((item, index) => ({
          index,
          remainder:
            item.rawPercentage - Math.floor(item.rawPercentage * 10) / 10,
        }))
        .sort((a, b) => b.remainder - a.remainder);

      let pointer = 0;
      while (Math.abs(diff) >= 0.1 && sortedByRemainder.length > 0) {
        const targetIndex = sortedByRemainder[pointer % sortedByRemainder.length].index;
        rounded[targetIndex].matchPercentage =
          Math.round((rounded[targetIndex].matchPercentage + Math.sign(diff) * 0.1) * 10) / 10;
        diff = Math.round((diff - Math.sign(diff) * 0.1) * 10) / 10;
        pointer++;
      }
    }

    return rounded.map((item) => ({
      name: item.name,
      matchPercentage: item.matchPercentage,
      description: item.description,
    }));
  }

  private clamp(value: number, min: number, max: number): number {
    return Math.min(Math.max(value, min), max);
  }
}

export default HarryPotterEngine;