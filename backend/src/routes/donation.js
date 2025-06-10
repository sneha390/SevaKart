import express from 'express';
import { check, validationResult } from 'express-validator';
import authMiddleware from '../middleware/auth.js';
import Donation from '../models/Donation.js';
const router = express.Router();

// Create donation (donor only)
router.post(
  '/',
  [
    authMiddleware,
    check('items', 'Items are required').isArray({ min: 1 }),
    check('items.*.name', 'Item name is required').not().isEmpty(),
    check('items.*.category', 'Item category is required').not().isEmpty(),
    check('items.*.quantity', 'Item quantity must be a positive number').isInt({ min: 1 }),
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
      const donation = new Donation({
        ...req.body,
        donorId: req.user.id,
      });
      await donation.save();
      res.status(201).json(donation);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  }
);

// Get user's donations
router.get('/', authMiddleware, async (req, res) => {
  try {
    const donations = await Donation.find({
      $or: [{ donorId: req.user.id }, { recipientId: req.user.id }],
    }).populate('donorId recipientId', 'name organization');
    res.json(donations);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get urgent donation needs (mocked for frontend)
router.get('/urgent', authMiddleware, async (req, res) => {
  try {
    // Mocked data to match frontend urgent needs
    const urgentNeeds = [
      {
        organization: 'Local Food Bank',
        need: 'Canned goods & non-perishables',
        distance: '1.4 miles away',
        deadline: 'Needed by tomorrow',
      },
      {
        organization: 'Community Kitchen',
        need: 'Fresh vegetables & bread',
        distance: '0.8 miles away',
        deadline: 'Needed by today',
        urgent: true,
      },
      {
        organization: 'Homeless Shelter',
        need: 'Ready-to-eat meals & bottled water',
        distance: '2.1 miles away',
        deadline: 'Needed within 3 days',
      },
    ];
    res.json(urgentNeeds);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;  