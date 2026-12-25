import express from 'express';
import Content from '../models/Content.js';
import Product from '../models/Product.js';
import { requireStaff } from '../middleware/auth.js';

const router = express.Router();

function stripMongoId(doc) {
  const plain = typeof doc.toObject === 'function' ? doc.toObject() : { ...doc };
  const { _id, ...clean } = plain;
  return clean;
}

// Site Content (Hero, Announcement, Store Contact Info)
router.get('/content', async (_req, res, next) => {
  try {
    const content = await Content.findOne({ key: 'site' }).select('-_id -key').lean();
    res.json({ content: content || {} });
  } catch (err) {
    next(err);
  }
});

router.put('/content', requireStaff, async (req, res, next) => {
  try {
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

    const updates = { updatedAt: new Date().toISOString() };
    for (const key of allowedFields) {
      if (req.body && req.body[key] !== undefined) {
        updates[key] = String(req.body[key]).trim();
      }
    }

    const updated = await Content.findOneAndUpdate(
      { key: 'site' },
      { $set: updates },
      { new: true, upsert: true }
    )
      .select('-_id -key')
      .lean();

    res.json({ content: updated });
  } catch (err) {
    next(err);
  }
});

// Products Catalog Management
router.get('/products', async (_req, res, next) => {
  try {
    const products = await Product.find().select('-_id').sort({ createdAt: -1 }).lean();
    res.json({ products });
  } catch (err) {
    next(err);
  }
});

router.post('/products', requireStaff, async (req, res, next) => {
  try {
    const {
      name,
      category,
      description,
      basePrice,
      image,
      germinationRate,
      season,
      sowingDepth,
      featured,
    } = req.body || {};

    if (!name?.trim() || !category?.trim() || !basePrice) {
      return res.status(400).json({ error: 'Product name, category, and basePrice are required' });
    }

    const newProduct = await Product.create({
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
    });

    res.status(201).json({ product: stripMongoId(newProduct) });
  } catch (err) {
    next(err);
  }
});

router.put('/products/:id', requireStaff, async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = {};
    if (req.body.name !== undefined) updates.name = String(req.body.name).trim();
    if (req.body.category !== undefined) updates.category = String(req.body.category).trim();
    if (req.body.description !== undefined) updates.description = String(req.body.description).trim();
    if (req.body.basePrice !== undefined) updates.basePrice = Math.max(1, Number(req.body.basePrice));
    if (req.body.image !== undefined) updates.image = String(req.body.image).trim();
    if (req.body.germinationRate !== undefined) {
      updates.germinationRate = String(req.body.germinationRate).trim();
    }
    if (req.body.season !== undefined) updates.season = String(req.body.season).trim();
    if (req.body.sowingDepth !== undefined) updates.sowingDepth = String(req.body.sowingDepth).trim();
    if (req.body.featured !== undefined) updates.featured = Boolean(req.body.featured);

    const updated = await Product.findOneAndUpdate({ id }, updates, { new: true })
      .select('-_id')
      .lean();

    if (!updated) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json({ product: updated });
  } catch (err) {
    next(err);
  }
});

router.delete('/products/:id', requireStaff, async (req, res, next) => {
  try {
    const { id } = req.params;
    const deleted = await Product.findOneAndDelete({ id }).lean();

    if (!deleted) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json({ deletedId: id });
  } catch (err) {
    next(err);
  }
});

export default router;
