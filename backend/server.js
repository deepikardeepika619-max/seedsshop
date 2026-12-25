import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import express from 'express';
import cors from 'cors';
import { connectDB, seedInitialData } from './utils/db.js';
import authRoutes from './routes/authRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import enquiryRoutes from './routes/enquiryRoutes.js';
import contentRoutes from './routes/contentRoutes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '.env') });

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/', (_req, res) => {
  res.type('html').send(`<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>SEEDORA Backend API</title>
    <style>
      body {
        margin: 0;
        min-height: 100vh;
        display: grid;
        place-items: center;
        background: #f7f6f1;
        font-family: system-ui, -apple-system, sans-serif;
        color: #11261a;
        padding: 20px;
      }
      .card {
        background: #ffffff;
        border: 1px solid #e2dfd5;
        border-radius: 18px;
        padding: 32px 36px;
        max-width: 460px;
        width: 100%;
        box-shadow: 0 12px 30px rgba(17, 38, 26, 0.08);
        text-align: center;
      }
      .badge {
        display: inline-block;
        background: #e8f3ec;
        color: #2d6a4f;
        font-size: 0.78rem;
        font-weight: 700;
        padding: 5px 12px;
        border-radius: 999px;
        margin-bottom: 14px;
      }
      h1 {
        margin: 0 0 10px;
        font-size: 1.55rem;
        color: #11261a;
      }
      p {
        margin: 0 0 22px;
        color: #5a685f;
        font-size: 0.95rem;
      }
      .links {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      a {
        display: block;
        padding: 11px 16px;
        border-radius: 10px;
        text-decoration: none;
        font-weight: 600;
        font-size: 0.92rem;
        border: 1px solid #e2dfd5;
        color: #1a3a27;
        background: #f7f6f1;
      }
      a:hover {
        background: #e8f3ec;
        border-color: #52b788;
      }
      a.primary {
        background: #1a3a27;
        color: #ffffff;
        border-color: #1a3a27;
      }
      a.primary:hover {
        background: #2d6a4f;
      }
    </style>
  </head>
  <body>
    <main class="card">
      <span class="badge">STATUS: ONLINE</span>
      <h1>SEEDORA Backend API is running</h1>
      <p>REST API server for SEEDORA &ndash; The Green Seed Store.</p>
      <div class="links">
        <a href="/api/health">Health Check (/api/health)</a>
        <a href="/api/products">Seed Catalog (/api/products)</a>
        <a href="https://seedsshop-1.vercel.app" class="primary">Open SEEDORA Website</a>
      </div>
    </main>
  </body>
</html>`);
});

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'seedora-backend' });
});

app.use('/api/auth', authRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/enquiries', enquiryRoutes);
app.use('/api', contentRoutes);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: err.message || 'Internal server error' });
});

await connectDB();
await seedInitialData();

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`SEEDORA backend running at http://localhost:${PORT}`);
  });
}

export default app;
