import { supabase } from "@/lib/supabase";

export type ConnectionStatus = "pending" | "accepted" | "rejected";

export interface SoulConnection {
  id: string;
  senderId: string;
  receiverId: string;
  status: ConnectionStatus;
  createdAt: string;
}

// ── Send a connection request ────────────────────────────────
export async function sendConnectionRequest(
  senderId: string,
  receiverId: string
): Promise<SoulConnection | null> {
  const { data, error } = await supabase
    .from("soul_connections")
    .insert({ sender_id: senderId, receiver_id: receiverId })
    .select()
    .single();

  if (error) {
    console.error("Failed to send connection:", error.message);
    return null;
  }

  return mapRow(data);
}

// ── Accept a connection request ──────────────────────────────
export async function acceptConnection(connectionId: string): Promise<boolean> {
  const { error } = await supabase
    .from("soul_connections")
    .update({ status: "accepted" })
    .eq("id", connectionId);

  if (error) {
    console.error("Failed to accept connection:", error.message);
    return false;
  }
  return true;
}

// ── Reject a connection request ──────────────────────────────
export async function rejectConnection(connectionId: string): Promise<boolean> {
  const { error } = await supabase
    .from("soul_connections")
    .update({ status: "rejected" })
    .eq("id", connectionId);

  if (error) {
    console.error("Failed to reject connection:", error.message);
    return false;
  }
  return true;
}

// ── Delete a connection ──────────────────────────────────────
export async function deleteConnection(connectionId: string): Promise<boolean> {
  const { error } = await supabase
    .from("soul_connections")
    .delete()
    .eq("id", connectionId);

  if (error) {
    console.error("Failed to delete connection:", error.message);
    return false;
  }
  return true;
}

// ── Get all connections for a user ───────────────────────────
export async function getUserConnections(
  userId: string
): Promise<SoulConnection[]> {
  const { data, error } = await supabase
    .from("soul_connections")
    .select("*")
    .or(`sender_id.eq.${userId},receiver_id.eq.${userId}`)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Failed to fetch connections:", error.message);
    return [];
  }

  return (data ?? []).map(mapRow);
}

// ── Get pending requests received by a user ──────────────────
export async function getPendingRequests(
  userId: string
): Promise<SoulConnection[]> {
  const { data, error } = await supabase
    .from("soul_connections")
    .select("*")
    .eq("receiver_id", userId)
    .eq("status", "pending")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Failed to fetch pending requests:", error.message);
    return [];
  }

  return (data ?? []).map(mapRow);
}

// ── Get connection between two specific users ────────────────
export async function getConnectionBetween(
  userA: string,
  userB: string
): Promise<SoulConnection | null> {
  const { data, error } = await supabase
    .from("soul_connections")
    .select("*")
    .or(
      `and(sender_id.eq.${userA},receiver_id.eq.${userB}),and(sender_id.eq.${userB},receiver_id.eq.${userA})`
    )
    .limit(1)
    .maybeSingle();

  if (error) {
    console.error("Failed to fetch connection:", error.message);
    return null;
  }

  return data ? mapRow(data) : null;
}

// ── Helper ───────────────────────────────────────────────────
function mapRow(row: Record<string, unknown>): SoulConnection {
  return {
    id: row.id as string,
    senderId: row.sender_id as string,
    receiverId: row.receiver_id as string,
    status: row.status as ConnectionStatus,
    createdAt: row.created_at as string,
  };
}
