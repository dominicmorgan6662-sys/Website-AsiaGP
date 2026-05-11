import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const app = express();
const PORT = process.env.PORT || 3001;

const dataDir = path.join(__dirname, '..', 'data');
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

app.use(cors({
  origin: process.env.ALLOWED_ORIGIN || '*',
  methods: ['GET', 'POST', 'PATCH', 'DELETE'],
}));
app.use(express.json());

app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

async function setupRoutes() {
  const [contactRouter, adminRouter] = await Promise.all([
    import('./routes/contact.js'),
    import('./routes/admin.js'),
  ]);
  app.use('/api/contact', contactRouter.default);
  app.use('/api/admin', adminRouter.default);
}

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, 'admin', 'index.html'));
});

const distPath = path.join(__dirname, '..', 'dist');
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
  app.get('*', (req, res) => {
    if (!req.path.startsWith('/api') && !req.path.startsWith('/admin')) {
      res.sendFile(path.join(distPath, 'index.html'));
    }
  });
}

setupRoutes().then(() => {
  app.listen(PORT, () => {
    console.log(`Neware API server running on port ${PORT}`);
    console.log(`Admin dashboard: http://localhost:${PORT}/admin`);
  });
}).catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
