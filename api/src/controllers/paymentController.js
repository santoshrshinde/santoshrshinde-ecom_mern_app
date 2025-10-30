const Payment = require('../models/payment');

class PaymentController {
    // Create a new payment
    async createPayment(req, res) {
        try {
            const payment = new Payment({
                userId: req.user.userId,
                orderId: req.body.orderId,
                paymentMethod: req.body.paymentMethod,
                amount: req.body.amount,
                status: req.body.status || 'pending'
            });
            await payment.save();
            res.status(201).json(payment);
        } catch (err) {
            res.status(400).json({ message: err.message });
        }
    }

    // Get all payments for the authenticated user
    async getUserPayments(req, res) {
        try {
            const payments = await Payment.find({ userId: req.user.userId });
            res.json(payments);
        } catch (err) {
            res.status(500).json({ message: err.message });
        }
    }

    // Get payment by ID (only if it belongs to the user)
    async getPaymentById(req, res) {
        try {
            const payment = await Payment.findOne({ _id: req.params.id, userId: req.user.userId });
            if (!payment) return res.status(404).json({ message: 'Payment not found' });
            res.json(payment);
        } catch (err) {
            res.status(500).json({ message: err.message });
        }
    }

    // Update payment status (for demonstration)
    async updatePayment(req, res) {
        try {
            const payment = await Payment.findOneAndUpdate(
                { _id: req.params.id, userId: req.user.userId },
                { status: req.body.status },
                { new: true }
            );
            if (!payment) return res.status(404).json({ message: 'Payment not found' });
            res.json(payment);
        } catch (err) {
            res.status(400).json({ message: err.message });
        }
    }
}

module.exports = PaymentController;