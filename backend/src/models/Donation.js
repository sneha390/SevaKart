import mongoose from 'mongoose';

const donationSchema = new mongoose.Schema({
  donorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  recipientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  items: [{
    name: { type: String, required: true },
    category: { type: String, required: true },
    quantity: { type: Number, required: true },
    expiryDate: { type: Date },
  }],
  pickupTime: { type: Date },
  status: { type: String, enum: ['scheduled', 'picked_up', 'delivered'], default: 'scheduled' },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model('Donation', donationSchema);