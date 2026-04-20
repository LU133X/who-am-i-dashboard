import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

if (!isSupabaseConfigured) {
  throw new Error(
    'Supabase configuration missing!\n\n' +
    'Required environment variables are not set:\n' +
    (!supabaseUrl ? '- VITE_SUPABASE_URL\n' : '') +
    (!supabaseAnonKey ? '- VITE_SUPABASE_ANON_KEY\n' : '') +
    '\nTo fix this:\n' +
    '1. Create a .env file in the project root (if it doesn\'t exist)\n' +
    '2. Add the following lines:\n' +
    '   VITE_SUPABASE_URL=your-supabase-url\n' +
    '   VITE_SUPABASE_ANON_KEY=your-supabase-anon-key\n' +
    '3. Restart the development server\n\n' +
    'Get your credentials from: https://supabase.com/dashboard/project/_/settings/api'
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export function requireSupabase() {
  if (!isSupabaseConfigured) {
    throw new Error("Supabase is not configured. Check your environment variables.");
  }
  return supabase;
}