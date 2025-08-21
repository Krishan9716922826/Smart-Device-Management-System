
const Joi = require('joi');
const deviceService = require('../services/deviceService');

// Validation schemas
const createDeviceSchema = Joi.object({
    name: Joi.string().required(),
    type: Joi.string().required(),
    status: Joi.string().valid('active', 'inactive', 'maintenance').optional()
});

const updateDeviceSchema = Joi.object({
    name: Joi.string().optional(),
    type: Joi.string().optional(),
    status: Joi.string().valid('active', 'inactive', 'maintenance').optional()
});

const heartbeatSchema = Joi.object({
    status: Joi.string().valid('active', 'inactive', 'maintenance').optional()
});

async function createDevice(req, res) {
    try {
        const { error } = createDeviceSchema.validate(req.body);
        if (error) return res.status(400).json({ success: false, message: error.details[0].message });

        const ownerId = req.user.userId;
        const device = await deviceService.createDevice(req.body, ownerId);
        res.status(201).json({ success: true, device });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
}

async function listDevices(req, res) {
    try {
        const ownerId = req.user.userId;
        const devices = await deviceService.listDevices(ownerId, req.query);
        res.status(200).json({ success: true, devices });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
}

async function updateDevice(req, res) {
    try {
        const { error } = updateDeviceSchema.validate(req.body);
        if (error) return res.status(400).json({ success: false, message: error.details[0].message });

        const ownerId = req.user.userId;
        const deviceId = req.params.id;
        const device = await deviceService.updateDevice(deviceId, ownerId, req.body);
        res.status(200).json({ success: true, device });
    } catch (err) {
        res.status(404).json({ success: false, message: err.message });
    }
}

async function deleteDevice(req, res) {
    try {
        const ownerId = req.user.userId;
        const deviceId = req.params.id;
        await deviceService.deleteDevice(deviceId, ownerId);
        res.status(200).json({ success: true, message: 'Device deleted successfully' });
    } catch (err) {
        res.status(404).json({ success: false, message: err.message });
    }
}

async function recordHeartbeat(req, res) {
    try {
        const { error, value } = heartbeatSchema.validate(req.body);
        if (error) return res.status(400).json({ success: false, message: error.details[0].message });

        const ownerId = req.user.userId;
        const deviceId = req.params.id;
        const device = await deviceService.recordHeartbeat(deviceId, ownerId, value.status);
        res.status(200).json({ success: true, message: 'Device heartbeat recorded', last_active_at: device.last_active_at });
    } catch (err) {
        res.status(404).json({ success: false, message: err.message });
    }
}

module.exports = { createDevice, listDevices, updateDevice, deleteDevice, recordHeartbeat };