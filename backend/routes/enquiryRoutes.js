import express from 'express';
import { readData, writeData } from '../utils/fileStore.js';
import { authenticateOptional, requireStaff } from '../middleware/auth.js';

const router = express.Router();
const VALID_ENQUIRY_STATUSES = ['New', 'In Progress', 'Resolved'];

router.post('/', authenticateOptional, (req, res) => {
  const { name, phone, email, message } = req.body || {};

  if (!name?.trim() || !phone?.trim() || !message?.trim()) {
    return res.status(400).json({ error: 'Name, phone number, and message are required' });
  }

  const now = new Date().toISOString();
  const newEnquiry = {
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
  };

  const enquiries = readData('enquiries.json', []);
  enquiries.unshift(newEnquiry);
  writeData('enquiries.json', enquiries);

  res.status(201).json({ enquiry: newEnquiry });
});

router.get('/', requireStaff, (_req, res) => {
  const enquiries = readData('enquiries.json', []);
  res.json({ enquiries });
});

router.patch('/:id', requireStaff, (req, res) => {
  const { id } = req.params;
  const { status, staffNote } = req.body || {};

  if (status && !VALID_ENQUIRY_STATUSES.includes(status)) {
    return res
      .status(400)
      .json({ error: `Status must be one of: ${VALID_ENQUIRY_STATUSES.join(', ')}` });
  }

  const enquiries = readData('enquiries.json', []);
  const index = enquiries.findIndex((e) => e.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Enquiry not found' });
  }

  enquiries[index] = {
    ...enquiries[index],
    status: status || enquiries[index].status,
    staffNote: staffNote !== undefined ? String(staffNote).trim() : enquiries[index].staffNote,
    updatedAt: new Date().toISOString(),
  };

  writeData('enquiries.json', enquiries);
  res.json({ enquiry: enquiries[index] });
});

export default router;
