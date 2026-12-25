import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    basePrice: { type: Number, required: true, min: 1 },
    rating: { type: Number, default: 4.8 },
    reviews: { type: Number, default: 1 },
    featured: { type: Boolean, default: false },
    germinationRate: { type: String, default: '90%' },
    season: { type: String, default: 'All Season' },
    sowingDepth: { type: String, default: '0.5 cm' },
    image: { type: String, default: '' },
  },
  { versionKey: false, timestamps: true }
);

export default mongoose.models.Product || mongoose.model('Product', productSchema);
