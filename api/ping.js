import { createClient } from '@supabase/supabase-js';

export default async function handler(req, res) {
  const url = process.env.VITE_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return res.status(500).json({ status: 'config mancante' });

  const supabase = createClient(url, key, { auth: { persistSession: false } });
  const { error } = await supabase
    .from('contact_requests')
    .select('id', { count: 'exact', head: true });

  res.setHeader('Cache-Control', 'no-store');
  if (error) return res.status(500).json({ status: 'errore' });
  return res.status(200).json({ status: 'ok' });
}