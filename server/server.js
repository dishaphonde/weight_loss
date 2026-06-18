const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'data.json');

app.use(cors());
app.use(express.json({ limit: '5mb' }));

function readData() {
  try {
    if (!fs.existsSync(DATA_FILE)) return {};
    const txt = fs.readFileSync(DATA_FILE, 'utf8');
    return txt ? JSON.parse(txt) : {};
  } catch (e) { return {}; }
}

function writeData(d) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(d, null, 2), 'utf8');
    return true;
  } catch (e) { return false; }
}

app.get('/api/data', (req, res) => {
  const data = readData();
  res.json({ ok: true, data });
});

app.post('/api/data', (req, res) => {
  const body = req.body || {};
  const success = writeData(body);
  if (success) return res.json({ ok: true });
  return res.status(500).json({ ok: false, error: 'Failed to write data' });
});

app.listen(PORT, () => console.log(`Project Fit server listening on http://localhost:${PORT}`));
