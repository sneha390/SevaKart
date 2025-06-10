import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';
import authRoutes from './routes/auth.js';
import foodItemsRoutes from './routes/foodItems.js';
import cartRoutes from './routes/cart.js';
import donationRequestsRoutes from './routes/donationRequests.js';
import donationsRoutes from './routes/donation.js';
import messagesRoutes from './routes/messages.js';
import analyticsRoutes from './routes/analytics.js';
import scansRoutes from './routes/scans.js';

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/foodItems', foodItemsRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/donationRequests', donationRequestsRoutes);
app.use('/api/donations', donationsRoutes);
app.use('/api/messages', messagesRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/scans', scansRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));