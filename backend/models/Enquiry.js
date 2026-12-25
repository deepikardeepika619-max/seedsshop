import mongoose from 'mongoose';

const enquirySchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    userId: { type: String, default: null },
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, default: '', trim: true },
    message: { type: String, required: true, trim: true },
    status: { type: String, default: 'New', enum: ['New', 'In Progress', 'Resolved'] },
    staffNote: { type: String, default: '' },
    createdAt: { type: String, default: () => new Date().toISOString() },
    updatedAt: { type: String, default: () => new Date().toISOString() },
  },
  { versionKey: false }
);

export default mongoose.models.Enquiry || mongoose.model('Enquiry', enquirySchema);
