const Payment = require('../models/payment');

exports.initiatePayment = async (req, res) => {
    const { userId, amount, currency } = req.body;

    try {
        const payment = await Payment.create({
            user_id: userId,
            amount,
            currency,
            status: 'pending',
            reference: `PAY-${Date.now()}`
        });

        // Here you would integrate with a payment gateway
        // For example, redirect to payment gateway URL

        res.status(201).json({ message: 'Payment initiated', payment });
    } catch (error) {
        res.status(500).json({ message: 'Error initiating payment', error });
    }
};

exports.handleWebhook = async (req, res) => {
    const { paymentId, status } = req.body;

    try {
        const payment = await Payment.findByPk(paymentId);
        if (!payment) {
            return res.status(404).json({ message: 'Payment not found' });
        }

        payment.status = status;
        await payment.save();

        res.status(200).json({ message: 'Payment status updated', payment });
    } catch (error) {
        res.status(500).json({ message: 'Error handling webhook', error });
    }
};