
const mongoose = require('mongoose');

const deviceSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    type: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ['active', 'inactive', 'maintenance'],
      default: 'active',
    },
    last_active_at: {
      type: Date,
      default: Date.now,
    },
    owner_id: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User', // This creates a reference to the User model
    },
  },
  {
    timestamps: true, // Adds createdAt and updatedAt
  }
);

const Device = mongoose.model('Device', deviceSchema);
module.exports = Device;