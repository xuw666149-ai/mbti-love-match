import cors from 'cors';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, '..');
const app = express();
const port = process.env.PORT || 4174;

app.use(cors());
app.use(express.json());

const readJson = (fileName) => {
  const file = path.join(root, 'src', 'data', fileName);
  return JSON.parse(fs.readFileSync(file, 'utf-8'));
};

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, app: 'mbti-love-match' });
});

app.get('/api/personalities', (_req, res) => {
  res.json(readJson('personalities.json'));
});

app.get('/api/questions/:type', (req, res) => {
  const type = String(req.params.type || '').toUpperCase();
  const questions = readJson('questions.json').filter((item) => item.type === type);
  res.json(questions);
});

app.listen(port, () => {
  console.log(`MBTI Love Match API running at http://localhost:${port}`);
});
