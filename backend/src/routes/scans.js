import express from 'express';
import { check, validationResult } from 'express-validator';
import authMiddleware from '../middleware/auth.js';
import Scan from '../models/Scan.js';
const router = express.Router();

// Create scan (donor only)
router.post(
  '/',
  [
    authMiddleware,
    check('name', 'Item name is required').not().isEmpty(),
    check('category', 'Category is required').not().isEmpty(),
    check('quantity', 'Quantity must be a positive number').isInt({ min: 1 }),
  ],
  async (req, res) => {
    if (req.user.userType !== 'donor') {
      return res.status(403).json({ message: 'Donor access required' });
    }

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const scan = new Scan({
        ...req.body,
        userId: req.user.id,
      });
      await scan.save();
      res.status(201).json(scan);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  }
);

// Get user's scans
router.get('/', authMiddleware, async (req, res) => {
  try {
    const scans = await Scan.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(scans);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;