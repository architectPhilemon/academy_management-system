//const Payment = require('../models/Payment');
//const stripe = require('stripe')(process.env.STRIPE_SECRET);

// Create payment session
const createPayment = async (req, res, next) => {
  try {
    const { studentId, amount } = req.body;
    const payment = await stripe.paymentIntents.create({
      amount: amount * 100,
      currency: 'usd',
      metadata: { studentId }
    });
    const newPayment = new Payment({ studentId, amount, status: 'Pending', method: 'Stripe' });
    await newPayment.save();
    res.json({ clientSecret: payment.client_secret, payment: newPayment });
  } catch (err) { next(err); }
};

// Get student payments
const getPayments = async (req, res, next) => {
  try {
    const payments = await Payment.find({ studentId: req.params.studentId });
    res.json(payments);
  } catch (err) { next(err); }
};

module.exports = { createPayment, getPayments };