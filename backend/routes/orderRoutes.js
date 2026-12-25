import express from 'express';
import { readData, writeData } from '../utils/fileStore.js';
import { authenticateOptional, requireAuth, requireStaff } from '../middleware/auth.js';
import { SIZE_MULTIPLIERS } from '../../src/data/products.js';

const router = express.Router();
const VALID_STATUSES = ['Pending', 'Confirmed', 'Packed', 'Shipped', 'Delivered', 'Cancelled'];

router.post('/', authenticateOptional, (req, res) => {
  const { customer, items } = req.body || {};

  if (!customer || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Customer details and at least one item are required' });
  }

  const { fullName, mobile, address, city, district, state, pinCode, email } = customer;
  if (!fullName?.trim() || !address?.trim() || !city?.trim() || !district?.trim() || !state?.trim()) {
    return res.status(400).json({ error: 'All required address fields must be filled' });
  }

  const cleanMobile = String(mobile || '').replace(/\s+/g, '');
  if (!/^[6-9]\d{9}$/.test(cleanMobile)) {
    return res.status(400).json({ error: 'Valid 10-digit Indian mobile number is required' });
  }

  if (!/^\d{6}$/.test(String(pinCode || '').trim())) {
    return res.status(400).json({ error: 'Valid 6-digit PIN code is required' });
  }

  const catalog = readData('products.json', []);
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

  const newOrder = {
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
  };

  const orders = readData('orders.json', []);
  orders.unshift(newOrder);
  writeData('orders.json', orders);

  res.status(201).json({ order: newOrder });
});

router.get('/my', requireAuth, (req, res) => {
  const orders = readData('orders.json', []);
  const myOrders = orders.filter(
    (o) =>
      o.userId === req.user.id ||
      (o.userEmail && o.userEmail.toLowerCase() === req.user.email.toLowerCase())
  );
  res.json({ orders: myOrders });
});

router.get('/', requireStaff, (_req, res) => {
  const orders = readData('orders.json', []);
  res.json({ orders });
});

router.patch('/:orderId/status', requireStaff, (req, res) => {
  const { orderId } = req.params;
  const { status } = req.body || {};

  if (!VALID_STATUSES.includes(status)) {
    return res.status(400).json({ error: `Status must be one of: ${VALID_STATUSES.join(', ')}` });
  }

  const orders = readData('orders.json', []);
  const index = orders.findIndex((o) => o.orderId === orderId);

  if (index === -1) {
    return res.status(404).json({ error: 'Order not found' });
  }

  orders[index] = {
    ...orders[index],
    status,
    updatedAt: new Date().toISOString(),
  };

  writeData('orders.json', orders);
  res.json({ order: orders[index] });
});

export default router;
