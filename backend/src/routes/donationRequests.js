import express from 'express';
import { check, validationResult } from 'express-validator';
import authMiddleware from '../middleware/auth.js';
import DonationRequest from '../models/DonationRequests.js';
const router = express.Router();

// Create donation request (recipient only)
router.post(
  '/',
  [
    authMiddleware,
    check('foodName', 'Food name is required').not().isEmpty(),
    check('description', 'Description is required').not().isEmpty(),
    check('quantity', 'Quantity must be a positive number').isInt({ min: 1 }),
    check('preferredPickupDate', 'Preferred pickup date is required').isISO8601(),
  ],
  async (req, res) => {
    if (req.user.userType !== 'recipient') {
      return res.status(403).json({ message: 'Recipient access required' });
    }

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const donationRequest = new DonationRequest({
        ...req.body,
        userId: req.user.id,
      });
      await donationRequest.save();
      res.status(201).json(donationRequest);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  }
);

// Get all donation requests (for donors)
router.get('/', authMiddleware, async (req, res) => {
  if (req.user.userType !== 'donor') {
    return res.status(403).json({ message: 'Donor access required' });
  }

  try {
    const requests = await DonationRequest.find({ status: 'pending' }).populate('userId', 'name organization');
    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update donation request status (donor or recipient)
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const donationRequest = await DonationRequest.findById(req.params.id);
    if (!donationRequest) {
      return res.status(404).json({ message: 'Donation request not found' });
    }

    if (donationRequest.userId.toString() !== req.user.id && req.user.userType !== 'donor') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    Object.assign(donationRequest, req.body);
    await donationRequest.save();
    res.json(donationRequest);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

export default router;