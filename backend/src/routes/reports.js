const express = require('express');
const router = express.Router();
const reportController = require('../controllers/reportController');
const auth = require('../middleware/auth');

// GET /api/reports/sales-summary
router.get('/sales-summary', auth, reportController.getSalesSummary);

module.exports = router;
