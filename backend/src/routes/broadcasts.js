const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const Broadcast = require('../models/Broadcast');

router.get('/', protect, async (req, res) => {
  try {
    const broadcasts = await Broadcast.findAll({
      where: { providerId: req.user.id },
      order: [['createdAt', 'DESC']]
    });
    res.json({
      success: true,
      count: broadcasts.length,
      data: broadcasts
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
    const { title, description, expiresAt } = req.body;
    const broadcast = await Broadcast.create({
      title,
      description,
      providerId: req.user.id,
      expiresAt: expiresAt ? new Date(expiresAt) : undefined
    });
    res.status(201).json({
      success: true,
      data: broadcast
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;