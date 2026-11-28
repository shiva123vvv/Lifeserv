const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const JobRequest = require('../models/JobRequest');

router.get('/', protect, async (req, res) => {
  try {
    const jobRequests = await JobRequest.findAll({
      where: { userId: req.user.id },
      order: [['postedAt', 'DESC']]
    });
    res.json({
      success: true,
      count: jobRequests.length,
      data: jobRequests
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
    const { title, description, budget, jobType, requiredSkills } = req.body;
    const jobRequest = await JobRequest.create({
      title,
      description,
      budget,
      jobType,
      userId: req.user.id,
      requiredSkills: requiredSkills || []
    });
    res.status(201).json({
      success: true,
      data: jobRequest
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;