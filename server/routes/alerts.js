const express = require('express');
const router = express.Router();
const alertController = require('../controllers/alertController');

// Public route - anyone can view alerts
router.get('/', alertController.getAlerts);

module.exports = router;
