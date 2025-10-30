// models/Payment.js
const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  orderId: { type: mongoose.Schema.Types.ObjectId, ref: 'Order' },
  paymentMethod: { type: String, enum: ['credit_card', 'paypal', 'stripe'] },
  paymentDate: { type: Date, default: Date.now },
  amount: Number,
  status: { type: String, enum: ['successful', 'failed', 'pending'], default: 'pending' }
});

module.exports = mongoose.model('Payment', paymentSchema);
