const Shipment = require('../models/Shipment');

// @desc    Get all shipments (supports optional ?status= filter)
// @route   GET /api/shipments
// @access  Private (JWT required)
const getShipments = async (req, res) => {
  try {
    const filter = {};
    if (req.query.status) {
      filter.status = req.query.status.toLowerCase();
    }

    const shipments = await Shipment.find(filter).sort({ timestamp: -1 });

    res.status(200).json({
      success: true,
      count: shipments.length,
      data: shipments,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching shipments' });
  }
};

module.exports = { getShipments };