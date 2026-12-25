import dns from 'dns';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import Staff from '../models/Staff.js';
import Product from '../models/Product.js';
import Content from '../models/Content.js';
import { products as defaultProducts } from '../../src/data/products.js';

let isConnected = false;

export async function connectDB() {
  if (isConnected || mongoose.connection.readyState === 1) {
    isConnected = true;
    return;
  }

  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('MONGODB_URI environment variable is not set');
  }

  if (uri.startsWith('mongodb+srv://')) {
    try {
      dns.setServers(['8.8.8.8', '1.1.1.1']);
    } catch {
      // Ignore if environment disallows overriding DNS servers
    }
  }

  await mongoose.connect(uri);
  isConnected = true;
  console.log('Connected to MongoDB Atlas');
}

export async function seedInitialData() {
  const [staffCount, userCount, contentCount, productCount] = await Promise.all([
    Staff.countDocuments(),
    User.countDocuments(),
    Content.countDocuments(),
    Product.countDocuments(),
  ]);

  if (staffCount === 0) {
    const staffPasswordHash = await bcrypt.hash('SeedoraStaff@123', 10);
    await Staff.create({
      id: 'staff-1',
      name: 'Seedora Staff Admin',
      email: 'staff@seedora.in',
      phone: '9876543210',
      passwordHash: staffPasswordHash,
      role: 'staff',
      createdAt: new Date().toISOString(),
    });
  }

  if (userCount === 0) {
    const userPasswordHash = await bcrypt.hash('SeedoraUser@123', 10);
    await User.create({
      id: 'user-1',
      name: 'Aarav Patel',
      email: 'user@seedora.in',
      phone: '9876501234',
      passwordHash: userPasswordHash,
      role: 'user',
      createdAt: new Date().toISOString(),
    });
  }

  if (contentCount === 0) {
    await Content.create({
      key: 'site',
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

  if (productCount === 0) {
    await Product.insertMany(defaultProducts);
  }
}
