const crypto = require("crypto");
const Order = require("../models/Order");
const Payment = require("../models/Payment");

// NOTE: This uses a safe MOCK payment flow by default so the project runs
// end-to-end without real Razorpay credentials. If RAZORPAY_KEY_ID and
// RAZORPAY_KEY_SECRET are set in .env, swap in the real `razorpay` npm
// package here following their official Node.js quick-start guide.

// @desc  Create a payment intent for an order
// @route POST /api/payments/create
const createPayment = async (req, res, next) => {
  try {
    const { orderId } = req.body;
    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ message: "Order not found" });

    if (order.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    const usingRealRazorpay = process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET;
    // Mock/test order id when real credentials are not configured
    const mockPaymentId = `mock_pay_${crypto.randomBytes(8).toString("hex")}`;

    const payment = await Payment.create({
      order: order._id,
      user: req.user._id,
      paymentId: mockPaymentId,
      amount: order.totalAmount,
      method: order.paymentMethod,
      status: "Processing",
    });

    res.status(201).json({
      payment,
      razorpayConfigured: Boolean(usingRealRazorpay),
      amount: order.totalAmount,
      currency: "INR",
      key: process.env.RAZORPAY_KEY_ID || null,
    });
  } catch (error) {
    next(error);
  }
};

// @desc  Verify / confirm a payment (mock verification)
// @route POST /api/payments/verify
const verifyPayment = async (req, res, next) => {
  try {
    const { paymentId, success = true } = req.body;
    const payment = await Payment.findOne({ paymentId });
    if (!payment) return res.status(404).json({ message: "Payment not found" });

    payment.status = success ? "Successful" : "Failed";
    await payment.save();

    const order = await Order.findById(payment.order);
    if (order) {
      order.paymentStatus = success ? "Successful" : "Failed";
      if (success) order.orderStatus = "Order Confirmed";
      await order.save();
    }

    res.json({ message: success ? "Payment successful" : "Payment failed", payment });
  } catch (error) {
    next(error);
  }
};

// @desc  Get payment by id
// @route GET /api/payments/:id
const getPaymentById = async (req, res, next) => {
  try {
    const payment = await Payment.findById(req.params.id).populate("order");
    if (!payment) return res.status(404).json({ message: "Payment not found" });
    res.json(payment);
  } catch (error) {
    next(error);
  }
};

module.exports = { createPayment, verifyPayment, getPaymentById };
