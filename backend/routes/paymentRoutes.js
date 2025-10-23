const express = require('express');
const router = express.Router();
const { createOrder, captureOrder } = require('../controllers/paymentController');

// Payment routes
router.post('/create-order', createOrder);
router.post('/capture/:orderId', captureOrder);

module.exports = router;
