import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/lib/supabase";
import { useAuth } from "../contexts/AuthContext";

export interface UserIdentity {
  archetype: string;
  matchPercentage: number;
  lastWorld: string;
  worldsExplored: number;
  timestamp: number;
  color: string;
}

export function useIdentity() {
  const { user } = useAuth();
  const [identity, setIdentity] = useState<UserIdentity | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch profile from Supabase
  useEffect(() => {
    if (!user) {
      setIdentity(null);
      setIsLoading(false);
      return;
    }

    let cancelled = false;

    async function fetchProfile() {
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("user_id", user!.id)
        .single();

      if (cancelled) return;

      if (error || !data) {
        setIdentity(null);
      } else {
        setIdentity({
          archetype: data.archetype ?? "",
          matchPercentage: data.match_percentage ?? 0,
          lastWorld: data.last_world ?? "",
          worldsExplored: data.worlds_explored ?? 0,
          timestamp: new Date(data.updated_at).getTime(),
          color: data.color ?? "#9333ea",
        });
      }
      setIsLoading(false);
    }

    fetchProfile();
    return () => {
      cancelled = true;
    };
  }, [user]);

  const updateIdentity = useCallback(
    async (updates: Partial<UserIdentity>) => {
      if (!user) return;

      const dbUpdates: Record<string, string | number | null> = {};
      if (updates.archetype !== undefined) dbUpdates.archetype = updates.archetype;
      if (updates.matchPercentage !== undefined) dbUpdates.match_percentage = updates.matchPercentage;
      if (updates.lastWorld !== undefined) dbUpdates.last_world = updates.lastWorld;
      if (updates.worldsExplored !== undefined) dbUpdates.worlds_explored = updates.worldsExplored;
      if (updates.color !== undefined) dbUpdates.color = updates.color;

      const { error } = await supabase
        .from("profiles")
        .update(dbUpdates as { archetype?: string; color?: string; last_world?: string; match_percentage?: number; worlds_explored?: number })
        .eq("user_id", user.id);

      if (error) {
        console.error("Failed to update identity:", error.message);
        return;
      }

      setIdentity((prev) => {
        const base: UserIdentity = prev ?? {
          archetype: "",
          matchPercentage: 0,
          lastWorld: "",
          worldsExplored: 0,
          timestamp: Date.now(),
          color: "#9333ea",
        };
        return { ...base, ...updates, timestamp: Date.now() };
      });
    },
    [user]
  );

  const clearIdentity = useCallback(() => {
    setIdentity(null);
  }, []);

  return {
    identity,
    isLoading,
    updateIdentity,
    clearIdentity,
  };
}