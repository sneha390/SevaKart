import express from 'express';
import { check, validationResult } from 'express-validator';
import authMiddleware from '../middleware/auth.js';
import Message from '../models/Message.js';
const router = express.Router();

// Get messages for a user
router.get('/', authMiddleware, async (req, res) => {
  try {
    const messages = await Message.find({
      $or: [{ senderId: req.user.id }, { recipientId: req.user.id }],
    })
      .populate('senderId recipientId', 'name organization')
      .sort({ createdAt: -1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Send message
router.post(
  '/',
  [
    authMiddleware,
    check('recipientId', 'Recipient ID is required').isMongoId(),
    check('message', 'Message is required').not().isEmpty(),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const message = new Message({
        senderId: req.user.id,
        recipientId: req.body.recipientId,
        message: req.body.message,
      });
      await message.save();
      await message.populate('senderId recipientId', 'name organization');
      res.status(201).json(message);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  }
);

// Mark message as read
router.put('/:id/read', authMiddleware, async (req, res) => {
  try {
    const message = await Message.findById(req.params.id);
    if (!message) {
      return res.status(404).json({ message: 'Message not found' });
    }
    if (message.recipientId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    message.read = true;
    await message.save();
    res.json(message);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

export default router;