const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');
const authMiddleware = require('../middleware/authMiddleware');

// Route to initiate a payment
router.post('/initiate', authMiddleware.verifyToken, paymentController.initiatePayment);

// Route to fetch payment history
router.get('/history', authMiddleware.verifyToken, paymentController.getPaymentHistory);

module.exports = router;