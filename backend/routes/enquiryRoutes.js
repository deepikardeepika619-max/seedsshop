import express from 'express';
import Enquiry from '../models/Enquiry.js';
import { authenticateOptional, requireStaff } from '../middleware/auth.js';

const router = express.Router();
const VALID_ENQUIRY_STATUSES = ['New', 'In Progress', 'Resolved'];

function stripMongoId(doc) {
  const plain = typeof doc.toObject === 'function' ? doc.toObject() : { ...doc };
  const { _id, ...clean } = plain;
  return clean;
}

router.post('/', authenticateOptional, async (req, res, next) => {
  try {
    const { name, phone, email, message } = req.body || {};

    if (!name?.trim() || !phone?.trim() || !message?.trim()) {
      return res.status(400).json({ error: 'Name, phone number, and message are required' });
    }

    const now = new Date().toISOString();
    const newEnquiry = await Enquiry.create({
      id: `ENQ-${Date.now().toString().slice(-6)}`,
      userId: req.user?.id || null,
      name: name.trim(),
      phone: phone.trim(),
      email: (email || '').trim(),
      message: message.trim(),
      status: 'New',
      staffNote: '',
      createdAt: now,
      updatedAt: now,
    });

    res.status(201).json({ enquiry: stripMongoId(newEnquiry) });
  } catch (err) {
    next(err);
  }
});

router.get('/', requireStaff, async (_req, res, next) => {
  try {
    const enquiries = await Enquiry.find().select('-_id').sort({ createdAt: -1 }).lean();
    res.json({ enquiries });
  } catch (err) {
    next(err);
  }
});

router.patch('/:id', requireStaff, async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status, staffNote } = req.body || {};

    if (status && !VALID_ENQUIRY_STATUSES.includes(status)) {
      return res
        .status(400)
        .json({ error: `Status must be one of: ${VALID_ENQUIRY_STATUSES.join(', ')}` });
    }

    const updates = { updatedAt: new Date().toISOString() };
    if (status) updates.status = status;
    if (staffNote !== undefined) updates.staffNote = String(staffNote).trim();

    const updated = await Enquiry.findOneAndUpdate({ id }, updates, { new: true })
      .select('-_id')
      .lean();

    if (!updated) {
      return res.status(404).json({ error: 'Enquiry not found' });
    }

    res.json({ enquiry: updated });
  } catch (err) {
    next(err);
  }
});

export default router;
