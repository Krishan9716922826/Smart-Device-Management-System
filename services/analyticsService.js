
const Device = require('../models/Device');
const DeviceLog = require('../models/DeviceLog');
const mongoose = require('mongoose')

// Find a device by its ID and owner to ensure security
async function findDevice(deviceId, ownerId) {
    const device = await Device.findOne({ _id: deviceId, owner_id: ownerId });
    if (!device) {
        throw new Error('Device not found or not owned by user');
    }
    return device;
}

// Create a new log entry
async function createLog(deviceId, ownerId, logData) {
    await findDevice(deviceId, ownerId); // Security check
    const log = new DeviceLog({ ...logData, device_id: deviceId });
    await log.save();
    return log;
}

// Fetch the last N log entries for a device
async function fetchLogs(deviceId, ownerId, limit) {
    await findDevice(deviceId, ownerId); // Security check
    return DeviceLog.find({ device_id: deviceId })
        .sort({ timestamp: -1 }) // Sort by newest first
        .limit(parseInt(limit, 10)); // Convert limit to a number
}

// Get aggregated usage data for a device
async function getAggregatedUsage(deviceId, ownerId, range) {
    await findDevice(deviceId, ownerId); // Security check

    const now = new Date();
    const pastDate = new Date();
    // Set the time range based on the 'range' parameter
    if (range === '24h') {
        pastDate.setHours(now.getHours() - 24);
    } else {
        throw new Error('Invalid range specified');
    }

    const result = await DeviceLog.aggregate([
        {
            $match: {
                device_id: new mongoose.Types.ObjectId(deviceId),
                event: 'units_consumed',
                timestamp: { $gte: pastDate, $lte: now }
            }
        },
        {
            $group: {
                _id: null,
                total_units: { $sum: '$value' }
            }
        }
    ]);

    return result[0] ? result[0].total_units : 0;
}

module.exports = { createLog, fetchLogs, getAggregatedUsage };