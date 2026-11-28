const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const Review = require('../models/Review');

router.get('/', protect, async (req, res) => {
  try {
    const reviews = await Review.findAll({
      where: { providerId: req.user.id },
      order: [['createdAt', 'DESC']]
    });
    res.json({
      success: true,
      count: reviews.length,
      data: reviews
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

router.post('/', protect, async (req, res) => {
  try {
    const { rating, title, comment, bookingId } = req.body;
    const review = await Review.create({
      rating,
      title,
      comment,
      userId: req.user.id,
      providerId: req.user.id,
      bookingId
    });
    res.status(201).json({
      success: true,
      data: review
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;