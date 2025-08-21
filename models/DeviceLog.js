
const mongoose = require('mongoose');

const deviceLogSchema = new mongoose.Schema(
  {
    device_id: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'Device', // Reference to the Device model
    },
    event: {
      type: String,
      required: true,
    },
    value: {
      type: mongoose.Schema.Types.Mixed, // Can store numbers, strings, or objects
      required: true,
    },
    timestamp: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

const DeviceLog = mongoose.model('DeviceLog', deviceLogSchema);
module.exports = DeviceLog;