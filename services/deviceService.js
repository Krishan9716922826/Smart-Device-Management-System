
const Device = require('../models/Device');

// Create a new device
async function createDevice(deviceData, ownerId) {
  const device = new Device({ ...deviceData, owner_id: ownerId });
  await device.save();
  return device;
}

// List devices with optional filtering
async function listDevices(ownerId, filters) {
  const query = { owner_id: ownerId };
  if (filters.type) {
    query.type = filters.type;
  }
  if (filters.status) {
    query.status = filters.status;
  }
  return Device.find(query);
}

// Find and update a device
async function updateDevice(deviceId, ownerId, updateData) {
  const device = await Device.findOneAndUpdate(
    { _id: deviceId, owner_id: ownerId }, // Find by ID and owner_id for security
    updateData,
    { new: true, runValidators: true } // Return the updated document and run schema validators
  );
  if (!device) {
    throw new Error('Device not found or not owned by user');
  }
  return device;
}

// Find and delete a device
async function deleteDevice(deviceId, ownerId) {
  const result = await Device.findOneAndDelete({ _id: deviceId, owner_id: ownerId });
  if (!result) {
    throw new Error('Device not found or not owned by user');
  }
}

// Record a device heartbeat
async function recordHeartbeat(deviceId, ownerId, status) {
    const device = await Device.findOneAndUpdate(
        { _id: deviceId, owner_id: ownerId },
        { last_active_at: new Date(), status: status || 'active' },
        { new: true, runValidators: true }
    );
    if (!device) {
        throw new Error('Device not found or not owned by user');
    }
    return device;
}

module.exports = { createDevice, listDevices, updateDevice, deleteDevice, recordHeartbeat };