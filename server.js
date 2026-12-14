import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(
  '/assets/aistudio',
  express.static(path.join(__dirname, 'public', 'assets', 'aistudio'), {
    fallthrough: false,
    maxAge: '1h'
  })
);

app.use('/assets/aistudio', (_err, _req, res, _next) => {
  res.status(404).end();
});

app.use(
  '/assets',
  express.static(path.join(__dirname, 'src', 'assets'), {
    fallthrough: false,
    maxAge: '1h'
  })
);

app.use('/assets', (_err, _req, res, _next) => {
  res.status(404).end();
});

app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server listening on http://0.0.0.0:${PORT}`);
});
