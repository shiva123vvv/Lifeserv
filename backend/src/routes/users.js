const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const userController = require('../controllers/userController');

router.get('/profile', protect, userController.getProfile);
router.patch('/profile', protect, userController.updateProfile);

module.exports = router;