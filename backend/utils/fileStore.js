import fs from 'fs';
import os from 'os';
import path from 'path';
import { fileURLToPath } from 'url';
import bcrypt from 'bcryptjs';
import { products as defaultProducts } from '../../src/data/products.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = process.env.VERCEL
  ? path.join(os.tmpdir(), 'seedora-data')
  : path.join(__dirname, '..', 'data');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

export function readData(filename, fallback = []) {
  const filePath = path.join(DATA_DIR, filename);
  if (!fs.existsSync(filePath)) {
    return fallback;
  }
  try {
    const raw = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function writeData(filename, data) {
  const filePath = path.join(DATA_DIR, filename);
  const tmpPath = `${filePath}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), 'utf-8');
  fs.renameSync(tmpPath, filePath);
}

export async function seedInitialData() {
  // Seed default 1 Staff + 1 Customer account if users.json does not exist
  const usersFile = path.join(DATA_DIR, 'users.json');
  if (!fs.existsSync(usersFile)) {
    const staffPasswordHash = await bcrypt.hash('SeedoraStaff@123', 10);
    const userPasswordHash = await bcrypt.hash('SeedoraUser@123', 10);

    writeData('users.json', [
      {
        id: 'staff-1',
        name: 'Seedora Staff Admin',
        email: 'staff@seedora.in',
        phone: '9876543210',
        passwordHash: staffPasswordHash,
        role: 'staff',
        createdAt: new Date().toISOString(),
      },
      {
        id: 'user-1',
        name: 'Aarav Patel',
        email: 'user@seedora.in',
        phone: '9876501234',
        passwordHash: userPasswordHash,
        role: 'user',
        createdAt: new Date().toISOString(),
      },
    ]);
  }

  if (!fs.existsSync(path.join(DATA_DIR, 'orders.json'))) {
    writeData('orders.json', []);
  }

  if (!fs.existsSync(path.join(DATA_DIR, 'enquiries.json'))) {
    writeData('enquiries.json', []);
  }

  if (!fs.existsSync(path.join(DATA_DIR, 'content.json'))) {
    writeData('content.json', {
      heroBadge: '100% Lab-Tested High Germination Seeds',
      heroTitle: 'Grow Your Own Green Paradise',
      heroDescription:
        'Discover premium quality seeds for your garden. From heirloom vegetables and juicy fruits to vibrant flowers and aromatic kitchen herbs.',
      announcement: 'Free shipping on all seed orders above ₹499 across India!',
      storeAddress: '42 Botanical Lane, Lalbagh Road, Bengaluru, Karnataka 560004',
      storePhone: '+91 98765 43210',
      storeEmail: 'care@seedora.in',
      storeHours: 'Mon – Sat: 9:00 AM – 7:00 PM IST',
      updatedAt: new Date().toISOString(),
    });
  }

  if (!fs.existsSync(path.join(DATA_DIR, 'products.json'))) {
    writeData('products.json', defaultProducts);
  }
}
