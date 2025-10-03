
import QRCode from 'qrcode';
export const config = { runtime: 'nodejs18.x' };
export default async function handler(req, res){
  try{
    const text = (req.query.text || 'https://example.org').toString();
    const png = await QRCode.toBuffer(text, { width: 420, margin: 1 });
    res.setHeader('Content-Type','image/png');
    res.setHeader('Cache-Control','public, max-age=86400');
    res.status(200).send(png);
  }catch(e){ res.status(500).send('qr error'); }
}
