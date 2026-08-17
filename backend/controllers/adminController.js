const User = require("../models/User");
const Restaurant = require("../models/Restaurant");
const Food = require("../models/Food");
const Order = require("../models/Order");
const Payment = require("../models/Payment");

// @desc  Get admin dashboard statistics
// @route GET /api/admin/dashboard
const getDashboardStats = async (req, res, next) => {
  try {
    const [totalUsers, totalRestaurants, totalFoodItems, totalOrders, pendingOrders, completedOrders] =
      await Promise.all([
        User.countDocuments({ role: "customer" }),
        Restaurant.countDocuments(),
        Food.countDocuments(),
        Order.countDocuments(),
        Order.countDocuments({ orderStatus: { $nin: ["Delivered", "Cancelled", "Rejected"] } }),
        Order.countDocuments({ orderStatus: "Delivered" }),
      ]);

    const revenueAgg = await Order.aggregate([
      { $match: { paymentStatus: "Successful" } },
      { $group: { _id: null, total: { $sum: "$totalAmount" } } },
    ]);

    const recentOrders = await Order.find().sort({ createdAt: -1 }).limit(5).populate("user", "name");

    res.json({
      totalUsers,
      totalRestaurants,
      totalFoodItems,
      totalOrders,
      pendingOrders,
      completedOrders,
      totalRevenue: revenueAgg[0]?.total || 0,
      recentOrders,
    });
  } catch (error) {
    next(error);
  }
};

// @desc  Get all users (search)
// @route GET /api/admin/users
const getUsers = async (req, res, next) => {
  try {
    const { search } = req.query;
    const query = { role: "customer" };
    if (search) query.name = { $regex: search, $options: "i" };
    const users = await User.find(query).select("-password");
    res.json(users);
  } catch (error) {
    next(error);
  }
};

// @desc  Block / unblock a user
// @route PUT /api/admin/users/:id/block
const toggleBlockUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    user.isBlocked = !user.isBlocked;
    await user.save();
    res.json({ message: `User ${user.isBlocked ? "blocked" : "unblocked"}`, user });
  } catch (error) {
    next(error);
  }
};

// @desc  Delete a user
// @route DELETE /api/admin/users/:id
const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ message: "User deleted successfully" });
  } catch (error) {
    next(error);
  }
};

// @desc  Get all orders (admin) with filters
// @route GET /api/admin/orders
const getAllOrders = async (req, res, next) => {
  try {
    const { status, search } = req.query;
    const query = {};
    if (status) query.orderStatus = status;
    if (search) query.orderId = { $regex: search, $options: "i" };
    const orders = await Order.find(query)
      .populate("user", "name email")
      .populate("restaurant", "name")
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    next(error);
  }
};

// @desc  Revenue report
// @route GET /api/admin/revenue
const getRevenue = async (req, res, next) => {
  try {
    const payments = await Payment.find({ status: "Successful" }).populate("order");
    const totalRevenue = payments.reduce((sum, p) => sum + p.amount, 0);
    const failedPayments = await Payment.find({ status: "Failed" });
    res.json({ totalRevenue, totalTransactions: payments.length, failedPayments: failedPayments.length, payments });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDashboardStats,
  getUsers,
  toggleBlockUser,
  deleteUser,
  getAllOrders,
  getRevenue,
};
