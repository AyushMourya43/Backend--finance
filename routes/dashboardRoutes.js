const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/authMiddleware');
const { getSummary, getTrends } = require('../controllers/dashboardController');

router.use(protect);

router.get('/summary', getSummary);
router.get('/trends',  authorize('analyst', 'admin'), getTrends);

module.exports = router;