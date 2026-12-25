import express from 'express';
import Order from '../models/Order.js';
import Product from '../models/Product.js';
import { authenticateOptional, requireAuth, requireStaff } from '../middleware/auth.js';
import { SIZE_MULTIPLIERS } from '../../src/data/products.js';

const router = express.Router();
const VALID_STATUSES = ['Pending', 'Confirmed', 'Packed', 'Shipped', 'Delivered', 'Cancelled'];

function stripMongoId(doc) {
  const plain = typeof doc.toObject === 'function' ? doc.toObject() : { ...doc };
  const { _id, ...clean } = plain;
  return clean;
}

router.post('/', authenticateOptional, async (req, res, next) => {
  try {
    const { customer, items } = req.body || {};

    if (!customer || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Customer details and at least one item are required' });
    }

    const { fullName, mobile, address, city, district, state, pinCode, email } = customer;
    if (
      !fullName?.trim() ||
      !address?.trim() ||
      !city?.trim() ||
      !district?.trim() ||
      !state?.trim()
    ) {
      return res.status(400).json({ error: 'All required address fields must be filled' });
    }

    const cleanMobile = String(mobile || '').replace(/\s+/g, '');
    if (!/^[6-9]\d{9}$/.test(cleanMobile)) {
      return res.status(400).json({ error: 'Valid 10-digit Indian mobile number is required' });
    }

    if (!/^\d{6}$/.test(String(pinCode || '').trim())) {
      return res.status(400).json({ error: 'Valid 6-digit PIN code is required' });
    }

    const catalog = await Product.find().lean();
    const verifiedItems = [];

    for (const item of items) {
      const product = catalog.find((p) => p.id === item.id);
      const qty = Math.max(1, parseInt(item.quantity, 10) || 1);
      const size = SIZE_MULTIPLIERS[item.size] ? item.size : '10g';
      const unitPrice = product
        ? Math.round(product.basePrice * SIZE_MULTIPLIERS[size])
        : Math.max(1, Number(item.price) || 0);

      verifiedItems.push({
        key: `${item.id}__${size}`,
        id: item.id,
        name: product ? product.name : item.name,
        image: product ? product.image : item.image,
        size,
        price: unitPrice,
        quantity: qty,
      });
    }

    const subtotal = verifiedItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shipping = subtotal >= 499 ? 0 : 49;
    const total = subtotal + shipping;

    const orderId = `SED-${Date.now().toString().slice(-6)}-${Math.floor(100 + Math.random() * 900)}`;
    const now = new Date().toISOString();

    const newOrder = await Order.create({
      orderId,
      userId: req.user?.id || null,
      userEmail: req.user?.email || (email || '').trim().toLowerCase() || null,
      customer: {
        fullName: fullName.trim(),
        mobile: cleanMobile,
        email: (email || '').trim(),
        address: address.trim(),
        city: city.trim(),
        district: district.trim(),
        state: state.trim(),
        pinCode: String(pinCode).trim(),
      },
      items: verifiedItems,
      subtotal,
      shipping,
      total,
      status: 'Pending',
      createdAt: now,
      updatedAt: now,
    });

    res.status(201).json({ order: stripMongoId(newOrder) });
  } catch (err) {
    next(err);
  }
});

router.get('/my', requireAuth, async (req, res, next) => {
  try {
    const emailRegex = new RegExp(`^${req.user.email.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'i');
    const myOrders = await Order.find({
      $or: [{ userId: req.user.id }, { userEmail: emailRegex }],
    })
      .select('-_id')
      .sort({ createdAt: -1 })
      .lean();

    res.json({ orders: myOrders });
  } catch (err) {
    next(err);
  }
});

router.get('/', requireStaff, async (_req, res, next) => {
  try {
    const orders = await Order.find().select('-_id').sort({ createdAt: -1 }).lean();
    res.json({ orders });
  } catch (err) {
    next(err);
  }
});

router.patch('/:orderId/status', requireStaff, async (req, res, next) => {
  try {
    const { orderId } = req.params;
    const { status } = req.body || {};

    if (!VALID_STATUSES.includes(status)) {
      return res.status(400).json({ error: `Status must be one of: ${VALID_STATUSES.join(', ')}` });
    }

    const updated = await Order.findOneAndUpdate(
      { orderId },
      { status, updatedAt: new Date().toISOString() },
      { new: true }
    )
      .select('-_id')
      .lean();

    if (!updated) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.json({ order: updated });
  } catch (err) {
    next(err);
  }
});

export default router;
