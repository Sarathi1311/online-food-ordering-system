const Order = require("../models/Order");
const Cart = require("../models/Cart");
const Restaurant = require("../models/Restaurant");
const Payment = require("../models/Payment");

const generateOrderId = async () => {
  const year = new Date().getFullYear();
  const count = await Order.countDocuments();
  const number = String(count + 1).padStart(6, "0");
  return `FH-${year}-${number}`;
};

// @desc  Place a new order (checkout)
// @route POST /api/orders
const createOrder = async (req, res, next) => {
  try {
    const { deliveryAddress, paymentMethod } = req.body;

    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: "Your cart is empty" });
    }

    const restaurant = await Restaurant.findById(cart.restaurant);
    if (!restaurant) return res.status(404).json({ message: "Restaurant not found" });
    if (!restaurant.isOpen) {
      return res.status(400).json({ message: "This restaurant is currently closed" });
    }
    if (cart.subtotal < restaurant.minimumOrder) {
      return res.status(400).json({
        message: `Minimum order amount for this restaurant is ₹${restaurant.minimumOrder}`,
      });
    }

    const orderId = await generateOrderId();

    const order = await Order.create({
      orderId,
      user: req.user._id,
      restaurant: cart.restaurant,
      items: cart.items.map((i) => ({
        food: i.food,
        name: i.name,
        price: i.price,
        quantity: i.quantity,
      })),
      deliveryAddress,
      paymentMethod,
      paymentStatus: paymentMethod === "COD" ? "Pending" : "Processing",
      subtotal: cart.subtotal,
      deliveryFee: cart.deliveryFee,
      tax: cart.tax,
      discount: cart.discount,
      totalAmount: cart.total,
    });

    // Clear the cart after order placement
    cart.items = [];
    cart.restaurant = undefined;
    cart.subtotal = 0;
    cart.deliveryFee = 0;
    cart.tax = 0;
    cart.discount = 0;
    cart.total = 0;
    await cart.save();

    res.status(201).json(order);
  } catch (error) {
    next(error);
  }
};

// @desc  Get all orders of the logged-in user (or all, for admin)
// @route GET /api/orders
const getOrders = async (req, res, next) => {
  try {
    const filter = req.user.role === "admin" ? {} : { user: req.user._id };
    const orders = await Order.find(filter)
      .populate("restaurant", "name image")
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    next(error);
  }
};

// @desc  Get single order by id
// @route GET /api/orders/:id
const getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id).populate("restaurant", "name image address");
    if (!order) return res.status(404).json({ message: "Order not found" });

    if (req.user.role !== "admin" && order.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to view this order" });
    }
    res.json(order);
  } catch (error) {
    next(error);
  }
};

// @desc  Update order status (Admin)
// @route PUT /api/orders/:id/status
const updateOrderStatus = async (req, res, next) => {
  try {
    const { orderStatus } = req.body;
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    order.orderStatus = orderStatus;
    if (orderStatus === "Delivered" && order.paymentMethod === "COD") {
      order.paymentStatus = "Successful";
    }
    await order.save();
    res.json(order);
  } catch (error) {
    next(error);
  }
};

// @desc  Cancel / delete an order
// @route DELETE /api/orders/:id
const cancelOrder = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    if (req.user.role !== "admin" && order.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    if (["Delivered", "Cancelled"].includes(order.orderStatus)) {
      return res.status(400).json({ message: `Order already ${order.orderStatus.toLowerCase()}` });
    }

    order.orderStatus = "Cancelled";
    await order.save();
    res.json({ message: "Order cancelled successfully", order });
  } catch (error) {
    next(error);
  }
};

module.exports = { createOrder, getOrders, getOrderById, updateOrderStatus, cancelOrder };
