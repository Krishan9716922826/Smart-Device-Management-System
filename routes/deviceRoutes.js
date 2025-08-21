
const express = require('express');
const deviceController = require('../controllers/deviceController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// All these routes are protected
router.post('/', protect, deviceController.createDevice);
router.get('/', protect, deviceController.listDevices);
router.patch('/:id', protect, deviceController.updateDevice);
router.delete('/:id', protect, deviceController.deleteDevice);
router.post('/:id/heartbeat', protect, deviceController.recordHeartbeat);

module.exports = router;