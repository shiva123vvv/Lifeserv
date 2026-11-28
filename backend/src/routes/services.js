const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const Service = require('../models/Service');

router.get('/', protect, async (req, res) => {
  try {
    const services = await Service.findAll({
      where: { providerId: req.user.id, isActive: true }
    });
    res.json({
      success: true,
      count: services.length,
      data: services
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
    const { title, description, price, duration } = req.body;
    const service = await Service.create({
      title,
      description,
      price,
      duration,
      providerId: req.user.id
    });
    res.status(201).json({
      success: true,
      data: service
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;