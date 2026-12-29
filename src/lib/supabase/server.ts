/**
 * Server-only Supabase configuration helper.
 * Never import this module into client-side React components.
 */
export interface SupabaseServerConfig {
  url: string;
  secretKey: string;
}

export function getSupabaseServerConfig(): SupabaseServerConfig | null {
  const url = import.meta.env.PUBLIC_SUPABASE_URL?.trim() || process.env.PUBLIC_SUPABASE_URL?.trim();
  const secretKey = process.env.SUPABASE_SECRET_KEY?.trim();
  if (!url || !secretKey) return null;
  return { url, secretKey };
}

export async function insertEnquiryToSupabase(
  table: 'enquiries' | 'quote_requests',
  payload: Record<string, unknown>
): Promise<{ ok: boolean; error?: string }> {
  const cfg = getSupabaseServerConfig();
  if (!cfg) {
    return { ok: false, error: 'Supabase backend is not configured.' };
  }

  const endpoint = `${cfg.url.replace(/\/$/, '')}/rest/v1/${table}`;
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: cfg.secretKey,
      Authorization: `Bearer ${cfg.secretKey}`,
      Prefer: 'return=minimal'
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    return { ok: false, error: `Upstream storage returned status ${response.status}.` };
  }

  return { ok: true };
}
