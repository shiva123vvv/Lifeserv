const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const Provider = require('../models/Provider');

router.get('/', protect, async (req, res) => {
  try {
    const providers = await Provider.findAll({
      where: { isActive: true },
      order: [['rating', 'DESC']]
    });
    res.json({
      success: true,
      count: providers.length,
      data: providers
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

router.get('/:id', protect, async (req, res) => {
  try {
    const provider = await Provider.findByPk(req.params.id, {
      include: [{ model: require('../models/User'), attributes: ['name', 'email'] }]
    });
    if (!provider) {
      return res.status(404).json({
        success: false,
        message: 'Provider not found'
      });
    }
    res.json({
      success: true,
      data: provider
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;