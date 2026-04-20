import { supabase } from "../lib/supabase";

import type { Category, QuizAnswer, QuizResult, StoredResult, TraitScores } from "../types/domain";

type Json = Record<string, unknown>;

// ── Helpers ──────────────────────────────────────────────────

function rowToStoredResult(row: Record<string, unknown>): StoredResult {
  const traits = (row.character_traits ?? {}) as TraitScores;
  return {
    id: row.id as string,
    userId: row.user_id as string,
    workId: row.work_id as string,
    category: row.category as Category,
    character: {
      name: row.character_name as string,
      image: (row.character_image as string) ?? null,
      traits,
      archetype: row.character_archetype as string,
    },
    score: row.score as number,
    matchPercent: row.match_percent as number,
    confidence: row.confidence as number,
    archetype: row.archetype as string,
    archetypeScore: row.archetype_score as number,
    conflict: row.conflict as number,
    clarity: row.clarity as number,
    description: row.description as string,
    shareText: row.share_text as string,
    secondary: (row.secondary_name as string)
      ? { name: row.secondary_name as string, score: row.secondary_score as number }
      : undefined,
    hybrid: (row.hybrid_with as string)
      ? {
          with: row.hybrid_with as string,
          score: row.hybrid_score as number,
          message: row.hybrid_message as string,
        }
      : undefined,
    tendencies: (row.tendencies as string[]) ?? [],
    createdAt: row.created_at as string,
  };
}

// ── Queries ──────────────────────────────────────────────────

export async function getStoredResults(userId: string): Promise<StoredResult[]> {
  const { data, error } = await supabase
    .from("quiz_results")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Failed to fetch results:", error.message);
    return [];
  }

  return (data ?? []).map((r) => rowToStoredResult(r as Record<string, unknown>));
}

export async function saveResult(
  result: QuizResult,
  userId: string,
  workId: string,
  category: Category
): Promise<StoredResult | null> {
  const insertRow = {
    user_id: userId,
    work_id: workId,
    category,
    character_name: result.character.name,
    character_image: result.character.image,
    character_archetype: result.character.archetype,
    character_traits: result.character.traits as unknown as Json,
    score: result.score,
    match_percent: result.matchPercent,
    confidence: result.confidence,
    archetype: result.archetype,
    archetype_score: result.archetypeScore,
    conflict: result.conflict,
    clarity: result.clarity,
    description: result.description,
    share_text: result.shareText,
    secondary_name: result.secondary?.name ?? null,
    secondary_score: result.secondary?.score ?? null,
    hybrid_with: result.hybrid?.with ?? null,
    hybrid_score: result.hybrid?.score ?? null,
    hybrid_message: result.hybrid?.message ?? null,
    tendencies: [] as string[],
  };

  const { data, error } = await supabase
    .from("quiz_results")
    .insert(insertRow)
    .select()
    .single();

  if (error) {
    console.error("Failed to save result:", error.message);
    return null;
  }

  return rowToStoredResult(data as Record<string, unknown>);
}

export async function saveAnswers(
  userId: string,
  workId: string,
  answers: QuizAnswer[]
): Promise<void> {
  const rows = answers.map((a) => ({
    user_id: userId,
    work_id: workId,
    question_id: a.questionId,
    question_text: a.text,
    selected_option: a.selectedOption,
    option_index: a.optionIndex,
    traits: a.traits as unknown as Json,
    answered_at: new Date(a.timestamp).toISOString(),
  }));

  const { error } = await supabase.from("user_answers").insert(rows as typeof rows);

  if (error) {
    console.error("Failed to save answers:", error.message);
  }
}

export async function getDepthLeaderboard(): Promise<
  { userId: string; depthScore: number; worldCount: number }[]
> {
  const { data, error } = await supabase
    .from("quiz_results")
    .select("user_id, work_id, score, tendencies");

  if (error) {
    console.error("Failed to fetch leaderboard:", error.message);
    return [];
  }

  const map = new Map<string, { userId: string; depth: number; worlds: Set<string> }>();

  (data ?? []).forEach((row) => {
    const existing = map.get(row.user_id) ?? {
      userId: row.user_id,
      depth: 0,
      worlds: new Set<string>(),
    };
    existing.depth += (row.tendencies?.length || 0) + (row.score || 0) / 25;
    existing.worlds.add(row.work_id);
    map.set(row.user_id, existing);
  });

  return Array.from(map.values())
    .map((item) => ({
      userId: item.userId,
      depthScore: Math.round(item.depth + item.worlds.size * 2),
      worldCount: item.worlds.size,
    }))
    .sort((a, b) => b.depthScore - a.depthScore);
}

export async function deleteResult(resultId: string): Promise<void> {
  const { error } = await supabase.from("quiz_results").delete().eq("id", resultId);
  if (error) {
    console.error("Failed to delete result:", error.message);
  }
}
