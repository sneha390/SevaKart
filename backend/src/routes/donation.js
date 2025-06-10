import express from 'express';
import { check, validationResult } from 'express-validator';
import auth from '../middleware/auth.js';
import Donation from '../models/Donation.js';
import User from '../models/User.js';

const router = express.Router();

// @route   POST /api/donations
// @desc    Create a new donation
// @access  Private
router.post('/', [
  auth,
  [
    check('items', 'Items are required').not().isEmpty(),
    check('expiryDate', 'Expiry date is required').not().isEmpty(),
    check('quantity', 'Quantity is required').isNumeric(),
    check('category', 'Category is required').not().isEmpty(),
  ]
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { items, expiryDate, quantity, category, description, location } = req.body;

    const newDonation = new Donation({
      donor: req.user.id,
      items,
      expiryDate,
      quantity,
      category,
      description,
      location,
      status: 'available'
    });

    const donation = await newDonation.save();
    res.json(donation);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET /api/donations
// @desc    Get all donations
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const donations = await Donation.find()
      .populate('donor', 'name email organization')
      .sort({ createdAt: -1 });
    res.json(donations);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET /api/donations/:id
// @desc    Get donation by ID
// @access  Private
router.get('/:id', auth, async (req, res) => {
  try {
    const donation = await Donation.findById(req.params.id)
      .populate('donor', 'name email organization');
    
    if (!donation) {
      return res.status(404).json({ message: 'Donation not found' });
    }

    res.json(donation);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Donation not found' });
    }
    res.status(500).send('Server Error');
  }
});

// @route   PUT /api/donations/:id/status
// @desc    Update donation status
// @access  Private
router.put('/:id/status', [
  auth,
  [
    check('status', 'Status is required').not().isEmpty()
  ]
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const donation = await Donation.findById(req.params.id);
    
    if (!donation) {
      return res.status(404).json({ message: 'Donation not found' });
    }

    // Check if user is the donor
    if (donation.donor.toString() !== req.user.id) {
      return res.status(401).json({ message: 'User not authorized' });
    }

    donation.status = req.body.status;
    await donation.save();

    res.json(donation);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Donation not found' });
    }
    res.status(500).send('Server Error');
  }
});

// @route   DELETE /api/donations/:id
// @desc    Delete a donation
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const donation = await Donation.findById(req.params.id);
    
    if (!donation) {
      return res.status(404).json({ message: 'Donation not found' });
    }

    // Check if user is the donor
    if (donation.donor.toString() !== req.user.id) {
      return res.status(401).json({ message: 'User not authorized' });
    }

    await donation.remove();
    res.json({ message: 'Donation removed' });
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Donation not found' });
    }
    res.status(500).send('Server Error');
  }
});

export default router;  