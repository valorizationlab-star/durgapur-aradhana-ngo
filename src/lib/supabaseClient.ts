import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl!, supabaseAnonKey!)
  : null;

/**
 * Converts a base64 Data URL (e.g. uploaded Challan receipt, custom logo/QR, partner doc)
 * into a Blob and uploads it to a public Supabase Storage bucket, returning its public URL.
 */
export async function uploadDataUrlToSupabase(
  bucket: 'receipts' | 'ngo-assets',
  fileName: string,
  dataUrl: string
): Promise<string | null> {
  if (!supabase || !dataUrl.startsWith('data:')) return null;

  try {
    const [meta, base64] = dataUrl.split(',');
    const mimeMatch = meta.match(/data:([^;]+);/);
    const contentType = mimeMatch?.[1] || 'application/octet-stream';
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const blob = new Blob([bytes], { type: contentType });
    const safePath = `${Date.now()}-${fileName.replace(/[^a-zA-Z0-9._-]/g, '_')}`;

    const { error } = await supabase.storage
      .from(bucket)
      .upload(safePath, blob, { contentType, upsert: true });

    if (error) {
      console.warn('Supabase storage upload skipped:', error.message);
      return null;
    }

    const { data } = supabase.storage.from(bucket).getPublicUrl(safePath);
    return data?.publicUrl || null;
  } catch (err) {
    console.warn('Supabase upload error:', err);
    return null;
  }
}
