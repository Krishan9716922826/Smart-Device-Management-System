
const express = require('express');
const analyticsController = require('../controllers/analyticsController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/:id/logs', protect, analyticsController.createLog);
router.get('/:id/logs', protect, analyticsController.fetchLogs);
router.get('/:id/usage', protect, analyticsController.getAggregatedUsage);

module.exports = router;