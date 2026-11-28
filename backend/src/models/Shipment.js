const mongoose = require('mongoose');

const shipmentSchema = new mongoose.Schema({
  shipmentId: {
    type: String,
    required: [true, 'Shipment tracking ID is required'],
    unique: true,
    trim: true,
  },
  customer: {
    type: String,
    required: [true, 'Customer name is required'],
    trim: true,
  },
  address: {
    type: String,
    required: [true, 'Delivery address is required'],
    trim: true,
  },
  status: {
    type: String,
    enum: {
      values: ['pending', 'in-transit', 'delivered', 'cancelled'],
      message: '{VALUE} is not a valid shipment status',
    },
    default: 'pending',
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Shipment', shipmentSchema);