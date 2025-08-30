import mongoose from 'mongoose';

const deliverySchema = new mongoose.Schema({
  orderId: String,
  customerDetails: {
    name: String,
    address: String,
    phone: String,
  },
  deliveryType: { type: String, enum: ['Donation', 'FoodOrder'], required: true },
  status: { type: String, enum: ['Pending', 'Accepted', 'Completed', 'Rejected'], default: 'Pending' },
  deliveryPersonId: { type: String, default: null },
  createdAt: { type: Date, default: Date.now },
  completedAt: { type: Date, expires: 7200 }, // TTL: 2 hours
}, { timestamps: true });

export default mongoose.model('Delivery', deliverySchema);