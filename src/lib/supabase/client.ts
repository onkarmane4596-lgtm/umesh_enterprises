/**
 * Optional browser-side Supabase client helper.
 * Active only when PUBLIC_SUPABASE_URL and PUBLIC_SUPABASE_PUBLISHABLE_KEY are configured.
 * Zero external network calls are made when running in default CONTENT_SOURCE=local mode.
 */
export interface SupabaseClientConfig {
  url: string;
  publishableKey: string;
}

export function getSupabasePublicConfig(): SupabaseClientConfig | null {
  const url = import.meta.env.PUBLIC_SUPABASE_URL?.trim();
  const publishableKey = import.meta.env.PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();
  if (!url || !publishableKey) return null;
  return { url, publishableKey };
}
