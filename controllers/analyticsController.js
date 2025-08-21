
const Joi = require('joi');
const analyticsService = require('../services/analyticsService');

const createLogSchema = Joi.object({
    event: Joi.string().required(),
    value: Joi.required(), // Use Joi.required() for mixed types
});

const getLogsSchema = Joi.object({
    limit: Joi.number().integer().min(1).default(10)
});

const getUsageSchema = Joi.object({
    range: Joi.string().valid('24h').required()
});

async function createLog(req, res) {
    try {
        const { error } = createLogSchema.validate(req.body);
        if (error) return res.status(400).json({ success: false, message: error.details[0].message });

        const { id: deviceId } = req.params;
        const ownerId = req.user.userId;
        await analyticsService.createLog(deviceId, ownerId, req.body);
        res.status(201).json({ success: true, message: 'Log entry created' });
    } catch (err) {
        res.status(404).json({ success: false, message: err.message });
    }
}

async function fetchLogs(req, res) {
    try {
        const { error, value } = getLogsSchema.validate(req.query);
        if (error) return res.status(400).json({ success: false, message: error.details[0].message });

        const { id: deviceId } = req.params;
        const ownerId = req.user.userId;
        const logs = await analyticsService.fetchLogs(deviceId, ownerId, value.limit);
        res.status(200).json({ success: true, logs });
    } catch (err) {
        res.status(404).json({ success: false, message: err.message });
    }
}

async function getAggregatedUsage(req, res) {
    try {
        const { error, value } = getUsageSchema.validate(req.query);
        if (error) return res.status(400).json({ success: false, message: error.details[0].message });

        const { id: deviceId } = req.params;
        const ownerId = req.user.userId;
        const totalUnits = await analyticsService.getAggregatedUsage(deviceId, ownerId, value.range);
        res.status(200).json({ success: true, device_id: deviceId, total_units: totalUnits });
    } catch (err) {
        res.status(404).json({ success: false, message: err.message });
    }
}

module.exports = { createLog, fetchLogs, getAggregatedUsage };