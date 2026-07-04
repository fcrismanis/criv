import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

let client: SupabaseClient | null = null;

export function isSupabaseConfigured(): boolean {
  return Boolean(url && serviceRoleKey);
}

/**
 * Cliente server-only com service role — bypassa RLS. Nunca importar
 * este módulo em código client-side (a service role key não tem NEXT_PUBLIC_).
 */
export function getSupabaseServerClient(): SupabaseClient | null {
  if (!isSupabaseConfigured()) return null;
  if (!client) {
    client = createClient(url!, serviceRoleKey!, {
      auth: { persistSession: false },
    });
  }
  return client;
}
