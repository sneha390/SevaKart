import express from 'express';
import authMiddleware from '../middleware/auth.js';
import Donation from '../models/Donation.js';
const router = express.Router();

// Get analytics data
router.get('/', authMiddleware, async (req, res) => {
  try {
    const donations = await Donation.find({ donorId: req.user.id });
    const totalDonations = donations.length;
    const totalWeight = donations.reduce((sum, donation) => {
      return sum + donation.items.reduce((itemSum, item) => itemSum + (item.quantity || 0), 0);
    }, 0);
    const categories = {};
    donations.forEach(donation => {
      donation.items.forEach(item => {
        categories[item.category] = (categories[item.category] || 0) + item.quantity;
      });
    });

    const insights = [
      {
        title: 'Donation Pattern',
        description: 'You regularly donate bread products. Consider scheduling pickups every Monday and Thursday.',
      },
      {
        title: 'Impact Maximizer',
        description: 'Community Kitchen frequently needs your dairy products. Increase donations by 20% to feed more people.',
      },
    ];

    res.json({
      totalDonations,
      totalWeight: `${totalWeight} lbs`,
      carbonSaved: `${Math.round(totalWeight * 0.437)} kg`,
      peopleFed: Math.round(totalWeight * 2),
      categories,
      insights,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;