import mongoose from 'mongoose';

const contentSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true, default: 'site' },
    heroBadge: { type: String, default: '' },
    heroTitle: { type: String, default: '' },
    heroDescription: { type: String, default: '' },
    announcement: { type: String, default: '' },
    storeAddress: { type: String, default: '' },
    storePhone: { type: String, default: '' },
    storeEmail: { type: String, default: '' },
    storeHours: { type: String, default: '' },
    updatedAt: { type: String, default: () => new Date().toISOString() },
  },
  { versionKey: false }
);

export default mongoose.models.Content || mongoose.model('Content', contentSchema);
