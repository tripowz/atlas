
export const config = { runtime: 'nodejs18.x' };

const ALLOWED = new Set(['upload.wikimedia.org','en.ferganatourism.uz','ferganatourism.uz']);

export default async function handler(req, res) {
  try {
    const src = req.query.src;
    if (!src) return res.status(400).send('src required');
    const u = new URL(src);
    if (!ALLOWED.has(u.hostname)) return res.status(400).send('host not allowed');
    const r = await fetch(src, { headers: { 'User-Agent': 'Margilan-Vercel/1.0' } });
    if (!r.ok) return res.status(502).send('upstream error');
    const type = r.headers.get('content-type') || 'image/jpeg';
    const buf = Buffer.from(await r.arrayBuffer());
    res.setHeader('Content-Type', type);
    res.setHeader('Cache-Control','public, max-age=86400, s-maxage=31536000, stale-while-revalidate=86400');
    res.status(200).send(buf);
  } catch(e) { res.status(500).send('error'); }
}
