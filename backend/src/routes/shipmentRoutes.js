const express = require('express');
const router = express.Router();
const { getShipments } = require('../controllers/shipmentController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', protect, getShipments);

module.exports = router;