import express from 'express';
import { check, validationResult } from 'express-validator';
import authMiddleware from '../middleware/auth.js';
import DonationRequest from '../models/DonationRequest.js';
import Donation from '../models/Donation.js';
import mongoose from 'mongoose';
const router = express.Router();

// Create donation request (recipient only)
router.post(
  '/',
  [
    authMiddleware,
  ],
  async (req, res) => {
    if (req.user.userType !== 'recipient') {
      return res.status(403).json({ message: 'Recipient access required' });
    }
    console.log(req.body);
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      console.log(errors.array());
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      console.log(req.body);
      const donationRequest = new DonationRequest({
        donation: new mongoose.Types.ObjectId(req.body.donationId),
        status: 'pending',
        recipient: req.user.id,
      });
      await donationRequest.save();
      console.log("Donation request created");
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
    const requests = await DonationRequest.find({ status: 'pending' }).populate('recipient', 'name organization');
    console.log(requests);
    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all approved donation requests for a recipient
router.get('/approved/:id', authMiddleware, async (req, res) => {
  try {
    // first get all the donations done by the recipient  
    const donations = await Donation.find({ 
      donor: req.params.id 
    });
    console.log(donations);
    // then get all the donation requests for the recipient
    const allDonationIds = donations.map(donation => donation._id);
    const allDonationRequests = await DonationRequest.find({
      status: 'approved'
    }).populate('donation').populate('recipient');
    console.log(allDonationRequests);
    res.json(allDonationRequests);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

//get donation requests by user id
router.get('/user/:id', authMiddleware, async (req, res) => {
  const requests = await DonationRequest.find({ recipient: req.params.id }).populate('recipient', 'name organization');
  res.json(requests);
});

// Update donation request status (donor or recipient)
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const donationRequest = await DonationRequest.findById(req.params.id);
    if (!donationRequest) {
      return res.status(404).json({ message: 'Donation request not found' });
    }

    if (donationRequest.recipient.toString() !== req.user.id && req.user.userType !== 'donor') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    Object.assign(donationRequest, req.body);
    await donationRequest.save();
    res.json(donationRequest);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// @route   POST api/donationRequests
// @desc    Create a new donation request
// @access  Private
router.post('/', [
  authMiddleware,
], async (req, res) => {
  try {
    console.log(req.body);
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { donationId, status } = req.body;

    // Check if donation exists and is available
    const donation = await Donation.findById(donationId);
    if (!donation) {
      return res.status(404).json({ msg: 'Donation not found' });
    }

    if (donation.status !== 'available') {
      return res.status(400).json({ msg: 'Donation is not available' });
    }

    // Create new request
    const newRequest = new DonationRequest({
      recipient: req.user.id,
      donation: donationId,
      status
    });

    const request = await newRequest.save();

    // Update donation status to reserved
    donation.status = 'reserved';
    await donation.save();

    res.json(request);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/donationRequests
// @desc    Get all donation requests for the current user
// @access  Private
router.get('/', authMiddleware, async (req, res) => {
  try {
    const requests = await DonationRequest.find({ recipient: req.user.id })
      .populate('donation')
      .sort({ createdAt: -1 });
    res.json(requests);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/donationRequests/:id
// @desc    Get donation request by ID
// @access  Private
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const request = await DonationRequest.findById(req.params.id)
      .populate('donation')
      .populate('recipient', 'name email');

    if (!request) {
      return res.status(404).json({ msg: 'Request not found' });
    }

    // Check if user is the recipient
    if (request.recipient._id.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'Not authorized' });
    }

    res.json(request);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Request not found' });
    }
    res.status(500).send('Server Error');
  }
});

// @route   PUT api/donationRequests/:id/status
// @desc    Update donation request status
// @access  Private
router.put('/:id/status', [
  authMiddleware,
  check('status', 'Status is required').not().isEmpty()
], async (req, res) => {
  try {
    console.log('Request body:', req.body);
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      console.log('Validation errors:', errors.array());
      return res.status(400).json({ errors: errors.array() });
    }

    console.log('Finding donation request with ID:', req.params.id);
    const request = await DonationRequest.findById(req.params.id);
    if (!request) {
      console.log('Request not found for ID:', req.params.id);
      return res.status(404).json({ msg: 'Request not found' });
    }

    const { status } = req.body;
    console.log('Updating request status to:', status);
    request.status = status;
    await request.save();
    console.log('Request status updated successfully');

    // If request is cancelled, update donation status back to available
    if (status === 'cancelled') {
      console.log('Request cancelled, updating donation status');
      const donation = await Donation.findById(request.donation);
      if (donation) {
        console.log('Found donation, updating status to available');
        donation.status = 'available';
        await donation.save();
        console.log('Donation status updated successfully');
      } else {
        console.log('Donation not found for ID:', request.donation);
      }
    }

    console.log('Request completed successfully');
    res.json(request);
  } catch (err) {
    console.error('Error in status update:', err.message);
    console.error('Error stack:', err.stack);
    res.status(500).send('Server Error');
  }
});

// @route   DELETE api/donationRequests/:id
// @desc    Delete a donation request
// @access  Private
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const request = await DonationRequest.findById(req.params.id);
    if (!request) {
      return res.status(404).json({ msg: 'Request not found' });
    }

    // Check if user is the recipient
    if (request.recipient.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'Not authorized' });
    }

    // Update donation status back to available
    const donation = await Donation.findById(request.donation);
    if (donation) {
      donation.status = 'available';
      await donation.save();
    }

    await request.remove();
    res.json({ msg: 'Request removed' });
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Request not found' });
    }
    res.status(500).send('Server Error');
  }
});

export default router;