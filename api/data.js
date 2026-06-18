const fs = require('fs');
const path = require('path');

// Simple API route to satisfy /api/data requests.
// Note: writing to disk in serverless environments may be ephemeral.
// This is primarily to avoid `not_found` on platforms like Vercel.

const DATA_FILE = path.join(process.cwd(), 'server', 'data.json');

function readData() {
  try {
    if (!fs.existsSync(DATA_FILE)) return {};
    const txt = fs.readFileSync(DATA_FILE, 'utf8');
    return txt ? JSON.parse(txt) : {};
  } catch (e) {
    return {};
  }
}

function writeData(d) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(d, null, 2), 'utf8');
    return true;
  } catch (e) {
    return false;
  }
}

module.exports = (req, res) => {
  // Allow simple CORS for direct browser calls
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();

  if (req.method === 'GET') {
    const data = readData();
    return res.status(200).json({ ok: true, data });
  }

  if (req.method === 'POST') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const parsed = body ? JSON.parse(body) : {};
        const ok = writeData(parsed);
        if (ok) return res.status(200).json({ ok: true });
        return res.status(500).json({ ok: false, error: 'write_failed' });
      } catch (e) {
        return res.status(400).json({ ok: false, error: 'invalid_json' });
      }
    });
    return;
  }

  res.setHeader('Allow', 'GET,POST,OPTIONS');
  res.status(405).end('Method Not Allowed');
};
