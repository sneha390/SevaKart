import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { check, validationResult } from 'express-validator';
import User from '../models/User.js';
const router = express.Router();

// Register
router.post(
  '/register',
  [
    check('name', 'Name is required').not().isEmpty(),
    check('email', 'Please include a valid email').isEmail(),
    check('password', 'Password must be 6 or more characters').isLength({ min: 6 }),
    check('userType', 'User type must be donor or recipient or deliveryPerson').isIn(['donor', 'recipient', 'deliveryPerson']),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, email, password, userType, organization, agreeToTerms } = req.body;

    try {
      let user = await User.findOne({ email });
      if (user) {
        return res.status(400).json({ message: 'User already exists' });
      }

      user = new User({
        name,
        email,
        password,
        userType, //'donor', 'recipient','deliveryPerson'
        organization,
        agreeToTerms,
      });

      await user.save();

      const payload = { id: user._id, userType: user.userType };
      const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1d' });

      res.status(201).json({ token, user: { id: user._id, name, email, userType, organization } });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  }
);

// Login
router.post(
  '/login',
  [
    check('email', 'Please include a valid email').isEmail(),
    check('password', 'Password is required').exists(),
  ],
  async (req, res) => {
    console.log('Login attempt started');
    
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      console.log('Validation errors:', errors.array());
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;
    console.log('Login attempt for email:', email);
    
    try {
      console.log('Attempting to find user in database');
      const user = await User.findOne({ email }).select('+password');
      
      if (!user) {
        console.log('User not found in database');
        return res.status(401).json({ message: 'Invalid credentials' });
      }
      console.log('User found:', user._id);

      console.log('Attempting to compare passwords');
      const isMatch = await user.comparePassword(password);
      
      if (!isMatch) {
        console.log('Password comparison failed');
        return res.status(401).json({ message: 'Invalid credentials' });
      }
      console.log('Password matched successfully');

      console.log('Generating JWT token');
      const payload = { id: user._id, userType: user.userType };
      const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1d' });
      
      console.log('Login successful, sending response');
      res.json({ 
        token, 
        user: { 
          id: user._id, 
          name: user.name, 
          email: user.email, 
          userType: user.userType, 
          organization: user.organization 
        } 
      });
    } catch (err) {
      console.log('Error during login process:', err);
      console.log('Error stack:', err.stack);
      res.status(500).json({ message: err.message });
    }
  }
);

export default router;