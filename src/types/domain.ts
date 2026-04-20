export type Language = "en" | "ar";

export type Category = "anime" | "movies" | "series" | "books";

export interface TraitScores {
  leadership: number;
  impulsiveness: number;
  intelligence: number;
  empathy: number;
  discipline: number;
  loyalty: number;
  ambition: number;
}

export interface Option {
  text: string;
  traits: Partial<TraitScores>;
}

export interface Question {
  id: number;
  text: string;
  weight: number;
  options: Option[];
}

export interface CharacterResult {
  name: string;
  archetype: string;
  description: string;
  traits: TraitScores;
  image?: string;
}

export interface QuizResult {
  character: {
    name: string;
    image: string | null;
    traits: TraitScores;
    archetype: string;
  };
  score: number;
  matchPercent: number;
  confidence: number;
  archetype: string;
  archetypeScore: number;
  conflict: number;
  clarity: number;
  description: string;
  shareText: string;
  secondary?: { name: string; score: number };
  hybrid?: { with: string; score: number; message: string };
  id?: string;
  userId?: string;
  workId?: string;
  category?: Category;
  createdAt?: string;
}

export interface QuizAnswer {
  questionId: number;
  text: string;
  selectedOption: string;
  optionIndex: number;
  traits: Partial<TraitScores>;
  timestamp: number;
}

export interface StoredResult extends QuizResult {
  id: string;
  userId: string;
  workId: string;
  category: Category;
  createdAt: string;
  tendencies: string[];  // ← أضف هذا السطر
}

export interface InsightReport {
  dominantArchetype: string;
  dominantTraits: string[];
  balancedTraits: string[];
  conflictAreas: string[];
  summary: string;
}