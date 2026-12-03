import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Browser / server Supabase client.
 * Returns null when env is not configured so local UI work can continue.
 */
export function getSupabaseClient(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    return null;
  }

  return createClient(url, key);
}
