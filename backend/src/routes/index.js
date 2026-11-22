const express = require('express');
const router = express.Router();
const healthRoutes = require('./health');

router.use('/health', healthRoutes);

router.get('/', (req, res) => {
  res.json({ message: 'Welcome to Lifeserv backend API' });
});

module.exports = router;