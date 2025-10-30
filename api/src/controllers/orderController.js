const Order = require('../models/order');

class OrderController {
    // Create a new order
    async createOrder(req, res) {
        try {
            const order = new Order({
                userId: req.user.userId,
                items: req.body.items,
                shippingAddress: req.body.shippingAddress,
                totalAmount: req.body.totalAmount,
                status: req.body.status,
                paymentStatus: req.body.paymentStatus
            });
            await order.save();
            res.status(201).json(order);
        } catch (err) {
            res.status(400).json({ message: err.message });
        }
    }

    // Get all orders for the authenticated user
    async getUserOrders(req, res) {
        try {
            const orders = await Order.find({ userId: req.user.userId });
            res.json(orders);
        } catch (err) {
            res.status(500).json({ message: err.message });
        }
    }

    // Get order by ID (only if it belongs to the user)
    async getOrderById(req, res) {
        try {
            const order = await Order.findOne({ _id: req.params.id, userId: req.user.userId });
            if (!order) return res.status(404).json({ message: 'Order not found' });
            res.json(order);
        } catch (err) {
            res.status(500).json({ message: err.message });
        }
    }

    // Update order status (for demonstration, only status and paymentStatus)
    async updateOrder(req, res) {
        try {
            const order = await Order.findOneAndUpdate(
                { _id: req.params.id, userId: req.user.userId },
                { status: req.body.status, paymentStatus: req.body.paymentStatus, updatedAt: new Date() },
                { new: true }
            );
            if (!order) return res.status(404).json({ message: 'Order not found' });
            res.json(order);
        } catch (err) {
            res.status(400).json({ message: err.message });
        }
    }

    // Delete order (optional, usually not allowed in production)
    async deleteOrder(req, res) {
        try {
            const order = await Order.findOneAndDelete({ _id: req.params.id, userId: req.user.userId });
            if (!order) return res.status(404).json({ message: 'Order not found' });
            res.json({ message: 'Order deleted' });
        } catch (err) {
            res.status(500).json({ message: err.message });
        }
    }
}

module.exports = OrderController;