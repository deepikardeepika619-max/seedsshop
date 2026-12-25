import express from 'express';
import cors from 'cors';
import { seedInitialData } from './utils/fileStore.js';
import authRoutes from './routes/authRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import enquiryRoutes from './routes/enquiryRoutes.js';
import contentRoutes from './routes/contentRoutes.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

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

await seedInitialData();

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`SEEDORA backend running at http://localhost:${PORT}`);
  });
}

export default app;
