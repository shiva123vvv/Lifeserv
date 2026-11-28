require('dotenv-flow').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const timeout = require('connect-timeout');
const rateLimit = require('express-rate-limit');
const xss = require('xss-clean');
const { testConnection } = require('./config/db');
const errorHandler = require('./middleware/errorHandler');
const logger = require('./utils/logger');

const app = express();
app.set('trust proxy', 1);

app.use(helmet());
app.use(cors({ origin: process.env.ALLOWED_ORIGINS || 'http://localhost:8081', credentials: true }));
app.use(express.json({ limit: '10kb' }));
app.use(xss());
app.use(timeout('15s'));
app.use((req, res, next) => {
  if (!req.timedout) next();
});

app.use(morgan('combined', { stream: { write: (message) => logger.info(message.trim()) } }));

const apiLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 500 });
app.use('/api', apiLimiter);

const v1Router = express.Router();

v1Router.use((req, res, next) => {
  logger.info(`[v1Router] ${req.method} ${req.url}`);
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');
  next();
});

// Broadcasts routes
const broadcastRoutes = require('./routes/broadcasts');
app.use('/api/v1/broadcasts', broadcastRoutes);
console.log('✅ Broadcast routes mounted at /api/v1/broadcasts');

// Users routes
const userRoutes = require('./routes/users');
app.use('/api/v1/users', userRoutes);
console.log('✅ Users routes mounted at /api/v1/users');

// Auth & resource routes
v1Router.use('/auth', require('./routes/auth'));
v1Router.use('/providers', require('./routes/providers'));
v1Router.use('/customers', require('./routes/customers'));
v1Router.use('/services', require('./routes/services'));
v1Router.use('/bookings', require('./routes/bookings'));
v1Router.use('/reviews', require('./routes/reviews'));
v1Router.use('/admin', require('./routes/adminRoutes'));
v1Router.use('/jobs', require('./routes/jobs'));
v1Router.use('/payments', require('./routes/payments'));
v1Router.use('/profile', require('./routes/profileRoutes'));
v1Router.use('/job-requests', require('./routes/jobRequests'));

// Withdraw routes
v1Router.use('/withdraw', require('./routes/withdrawals'));
v1Router.get('/user/available-balance', require('./middleware/auth').protect, require('./controllers/withdrawalController').getAvailableBalance);
v1Router.get('/user/financial-summary', require('./middleware/auth').protect, require('./controllers/withdrawalController').getFinancialSummary);

// Consolidate into v1Router
app.use('/api/v1', v1Router);
app.use('/api', v1Router); // Fallback

// Health check endpoint
app.get('/api/v1/health', (req, res) => {
  res.json({ success: true, status: 'operational' });
});

// Auto-cleanup scheduler - expired broadcasts
const { Broadcast } = require('./models');
const { Op } = require('sequelize');
setInterval(async () => {
  try {
    const count = await Broadcast.destroy({
      where: {
        expiresAt: { [Op.lt]: new Date() }
      }
    });
    if (count > 0) logger.info(`[Cleanup] Deleted ${count} expired broadcasts`);
  } catch (err) {
    logger.error(`[Cleanup Error] ${err.message}`);
  }
}, 3600000); // 1 Hour
require('dotenv-flow').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const timeout = require('connect-timeout');
const rateLimit = require('express-rate-limit');
const xss = require('xss-clean');
const { testConnection } = require('./config/db');
const errorHandler = require('./middleware/errorHandler');
const logger = require('./utils/logger');

const app = express();
app.set('trust proxy', 1);

app.use(helmet());
app.use(cors({ origin: process.env.ALLOWED_ORIGINS || 'http://localhost:8081', credentials: true }));
app.use(express.json({ limit: '10kb' }));
app.use(xss());
app.use(timeout('15s'));
app.use((req, res, next) => {
  if (!req.timedout) next();
});

app.use(morgan('combined', { stream: { write: (message) => logger.info(message.trim()) } }));

const apiLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 500 });
app.use('/api', apiLimiter);

const v1Router = express.Router();

v1Router.use((req, res, next) => {
  logger.info(`[v1Router] ${req.method} ${req.url}`);
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');
  next();
});

// Broadcasts routes
const broadcastRoutes = require('./routes/broadcasts');
app.use('/api/v1/broadcasts', broadcastRoutes);
console.log('✅ Broadcast routes mounted at /api/v1/broadcasts');

// Users routes
const userRoutes = require('./routes/users');
app.use('/api/v1/users', userRoutes);
console.log('✅ Users routes mounted at /api/v1/users');

// Auth & resource routes
v1Router.use('/auth', require('./routes/auth'));
v1Router.use('/providers', require('./routes/providers'));
v1Router.use('/customers', require('./routes/customers'));
v1Router.use('/services', require('./routes/services'));
v1Router.use('/bookings', require('./routes/bookings'));
v1Router.use('/reviews', require('./routes/reviews'));
v1Router.use('/admin', require('./routes/adminRoutes'));
v1Router.use('/jobs', require('./routes/jobs'));
v1Router.use('/payments', require('./routes/payments'));
v1Router.use('/profile', require('./routes/profileRoutes'));
v1Router.use('/job-requests', require('./routes/jobRequests'));

// Withdraw routes
v1Router.use('/withdraw', require('./routes/withdrawals'));
v1Router.get('/user/available-balance', require('./middleware/auth').protect, require('./controllers/withdrawalController').getAvailableBalance);
v1Router.get('/user/financial-summary', require('./middleware/auth').protect, require('./controllers/withdrawalController').getFinancialSummary);

// Consolidate into v1Router
app.use('/api/v1', v1Router);
app.use('/api', v1Router); // Fallback

// Health check endpoint
app.get('/api/v1/health', (req, res) => {
  res.json({ success: true, status: 'operational' });
});

// Auto-cleanup scheduler - expired broadcasts
const { Broadcast } = require('./models');
const { Op } = require('sequelize');
setInterval(async () => {
  try {
    const count = await Broadcast.destroy({
      where: {
        expiresAt: { [Op.lt]: new Date() }
      }
    });
    if (count > 0) logger.info(`[Cleanup] Deleted ${count} expired broadcasts`);
  } catch (err) {
    logger.error(`[Cleanup Error] ${err.message}`);
  }
}, 3600000); // 1 Hour
require('dotenv-flow').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const timeout = require('connect-timeout');
const rateLimit = require('express-rate-limit');
const xss = require('xss-clean');
const { testConnection } = require('./config/db');
const errorHandler = require('./middleware/errorHandler');
const logger = require('./utils/logger');

const app = express();
app.set('trust proxy', 1);
app.use(helmet());
app.use(cors({ origin: process.env.ALLOWED_ORIGINS || 'http://localhost:8081', credentials: true }));
app.use(express.json({ limit: '10kb' }));
app.use(xss());
app.use(timeout('15s'));
app.use((req, res, next) => {
  if (!req.timedout) next();
});
app.use(morgan('combined', { stream: { write: (message) => logger.info(message.trim()) } }));
const apiLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 500 });
app.use('/api', apiLimiter);

module.exports = app;
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const timeout = require('connect-timeout');
const rateLimit = require('express-rate-limit');
const xss = require('xss-clean');
const { testConnection } = require('./config/db');
const errorHandler = require('./middleware/errorHandler');
const logger = require('./utils/logger');

// App initialization
const app = express();

// Trust proxy
app.set('trust proxy', 1);

// Security & Logging
app.use(helmet());
app.use(cors({ origin: process.env.ALLOWED_ORIGINS || 'http://localhost:8081', credentials: true }));
app.use(express.json({ limit: '10kb' }));
app.use(xss());
app.use(timeout('15s'));
app.use((req, res, next) => {
  if (!req.timedout) next();
});

// Morgan logging
app.use(morgan('combined', { stream: { write: (message) => logger.info(message.trim()) } }));

// Rate limiting
const apiLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 500 });
app.use('/api', apiLimiter);