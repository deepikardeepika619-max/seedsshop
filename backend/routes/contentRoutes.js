import express from 'express';
import { readData, writeData } from '../utils/fileStore.js';
import { requireStaff } from '../middleware/auth.js';

const router = express.Router();

// Site Content (Hero, Announcement, Store Contact Info)
router.get('/content', (_req, res) => {
  const content = readData('content.json', {});
  res.json({ content });
});

router.put('/content', requireStaff, (req, res) => {
  const current = readData('content.json', {});
  const allowedFields = [
    'heroBadge',
    'heroTitle',
    'heroDescription',
    'announcement',
    'storeAddress',
    'storePhone',
    'storeEmail',
    'storeHours',
  ];

  const updated = { ...current };
  for (const key of allowedFields) {
    if (req.body && req.body[key] !== undefined) {
      updated[key] = String(req.body[key]).trim();
    }
  }
  updated.updatedAt = new Date().toISOString();

  writeData('content.json', updated);
  res.json({ content: updated });
});

// Products Catalog Management
router.get('/products', (_req, res) => {
  const products = readData('products.json', []);
  res.json({ products });
});

router.post('/products', requireStaff, (req, res) => {
  const { name, category, description, basePrice, image, germinationRate, season, sowingDepth, featured } =
    req.body || {};

  if (!name?.trim() || !category?.trim() || !basePrice) {
    return res.status(400).json({ error: 'Product name, category, and basePrice are required' });
  }

  const products = readData('products.json', []);
  const newProduct = {
    id: `seed-${Date.now()}`,
    name: name.trim(),
    category: category.trim(),
    description: (description || '').trim() || 'Premium high-germination garden seeds.',
    basePrice: Math.max(1, Number(basePrice)),
    rating: 4.8,
    reviews: 1,
    featured: Boolean(featured),
    germinationRate: (germinationRate || '90%').trim(),
    season: (season || 'All Season').trim(),
    sowingDepth: (sowingDepth || '0.5 cm').trim(),
    image:
      (image || '').trim() ||
      'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=800&q=80',
  };

  products.unshift(newProduct);
  writeData('products.json', products);
  res.status(201).json({ product: newProduct });
});

router.put('/products/:id', requireStaff, (req, res) => {
  const { id } = req.params;
  const products = readData('products.json', []);
  const index = products.findIndex((p) => p.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Product not found' });
  }

  const current = products[index];
  products[index] = {
    ...current,
    ...(req.body.name !== undefined && { name: String(req.body.name).trim() }),
    ...(req.body.category !== undefined && { category: String(req.body.category).trim() }),
    ...(req.body.description !== undefined && { description: String(req.body.description).trim() }),
    ...(req.body.basePrice !== undefined && { basePrice: Math.max(1, Number(req.body.basePrice)) }),
    ...(req.body.image !== undefined && { image: String(req.body.image).trim() }),
    ...(req.body.germinationRate !== undefined && {
      germinationRate: String(req.body.germinationRate).trim(),
    }),
    ...(req.body.season !== undefined && { season: String(req.body.season).trim() }),
    ...(req.body.sowingDepth !== undefined && { sowingDepth: String(req.body.sowingDepth).trim() }),
    ...(req.body.featured !== undefined && { featured: Boolean(req.body.featured) }),
  };

  writeData('products.json', products);
  res.json({ product: products[index] });
});

router.delete('/products/:id', requireStaff, (req, res) => {
  const { id } = req.params;
  const products = readData('products.json', []);
  const filtered = products.filter((p) => p.id !== id);

  if (filtered.length === products.length) {
    return res.status(404).json({ error: 'Product not found' });
  }

  writeData('products.json', filtered);
  res.json({ deletedId: id });
});

export default router;
