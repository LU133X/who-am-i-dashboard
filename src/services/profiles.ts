import { supabase } from "../lib/supabase";
import type { TraitScores } from "../types/domain";

export interface PublicProfile {
  userId: string;
  username: string;
  archetype: string;
  matchPercentage: number;
  worldsExplored: number;
  color: string;
  lastWorld: string;
  avatarUrl: string | null;
}

const mapRow = (row: {
  user_id: string;
  username: string | null;
  archetype: string | null;
  match_percentage: number | null;
  worlds_explored: number | null;
  color: string | null;
  last_world: string | null;
  avatar_url?: string | null;
}): PublicProfile => ({
  userId: row.user_id,
  username: row.username ?? "Unknown Soul",
  archetype: row.archetype ?? "",
  matchPercentage: row.match_percentage ?? 0,
  worldsExplored: row.worlds_explored ?? 0,
  color: row.color ?? "#ff3366",
  lastWorld: row.last_world ?? "",
  avatarUrl: row.avatar_url ?? null,
});

// ── Fetch all profiles (for explore) ─────────────────────────
export async function getAllProfiles(): Promise<PublicProfile[]> {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .order("updated_at", { ascending: false });

  if (error) {
    console.error("Failed to fetch profiles:", error.message);
    return [];
  }

  return (data ?? []).map(mapRow);
}

// ── Fetch a single profile by user_id ────────────────────────
export async function getProfileByUserId(
  userId: string
): Promise<PublicProfile | null> {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("user_id", userId)
    .single();

  if (error) {
    console.error("Failed to fetch profile:", error.message);
    return null;
  }

  return mapRow(data);
}

// ── Upload avatar to Supabase Storage and update profile ─────
export async function uploadAvatar(userId: string, file: File): Promise<string | null> {
  // Security check: verify authenticated user matches userId
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    console.error("Security: Cannot upload avatar - user not authenticated");
    return null;
  }
  
  if (user.id !== userId) {
    console.error(`Security: Attempted to upload avatar for userId [${userId}] while authenticated as [${user.id}]`);
    return null;
  }

  const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
  const path = `${userId}/avatar.${ext}`;

  const { error: uploadError } = await supabase
    .storage
    .from('avatars')
    .upload(path, file, { upsert: true, contentType: file.type });

  if (uploadError) {
    console.error('Avatar upload failed:', uploadError.message);
    return null;
  }

  const { data: { publicUrl } } = supabase.storage.from('avatars').getPublicUrl(path);
  // Cache-bust so the new image appears immediately
  const url = `${publicUrl}?t=${Date.now()}`;

  const { error: updateError } = await supabase
    .from('profiles')
    .update({ avatar_url: url })
    .eq('user_id', userId);

  if (updateError) {
    console.error('Profile update failed:', updateError.message);
    return null;
  }

  return url;
}

// ── Get average traits for a user from their quiz results ────
export async function getUserAverageTraits(
  userId: string
): Promise<TraitScores | null> {
  const { data, error } = await supabase
    .from("quiz_results")
    .select("character_traits")
    .eq("user_id", userId);

  if (error || !data || data.length === 0) return null;

  const keys: (keyof TraitScores)[] = [
    "leadership", "impulsiveness", "intelligence",
    "empathy", "discipline", "loyalty", "ambition",
  ];

  const sum: TraitScores = {
    leadership: 0, impulsiveness: 0, intelligence: 0,
    empathy: 0, discipline: 0, loyalty: 0, ambition: 0,
  };

  for (const row of data) {
    const traits = row.character_traits as unknown as TraitScores;
    if (!traits) continue;
    for (const k of keys) {
      sum[k] += traits[k] ?? 0;
    }
  }

  const avg: TraitScores = { ...sum };
  for (const k of keys) {
    avg[k] = Math.round(sum[k] / data.length);
  }

  return avg;
}