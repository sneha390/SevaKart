import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import fileUpload from 'express-fileupload';
import path from 'path';
import { fileURLToPath } from 'url';
import connectDB from './config/db.js';
import authRoutes from './routes/auth.js';
import foodItemsRoutes from './routes/foodItems.js';
import cartRoutes from './routes/cart.js';
import donationRequestsRoutes from './routes/donationRequests.js';
import donationsRoutes from './routes/donation.js';
import messagesRoutes from './routes/messages.js';
import analyticsRoutes from './routes/analytics.js';
import scansRoutes from './routes/scans.js';
import userRoutes from './routes/users.js';
import dilevryRoutes from './routes/delivery.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(fileUpload({
  createParentPath: true,
  limits: { 
    fileSize: 5 * 1024 * 1024 // 5MB max file size
  }
}));

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, '../uploads/avatars');
app.use('/uploads/avatars', express.static(uploadsDir));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/foodItems', foodItemsRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/donationRequests', donationRequestsRoutes);
app.use('/api/donations', donationsRoutes);
app.use('/api/messages', messagesRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/scans', scansRoutes);
app.use('/api/users', userRoutes);
app.use('/api/deliveries', dilevryRoutes);

// Error handling middleware
app.use((err, req, res,next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));