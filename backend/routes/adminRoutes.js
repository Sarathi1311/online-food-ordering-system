const express = require("express");
const router = express.Router();
const {
  getDashboardStats,
  getUsers,
  toggleBlockUser,
  deleteUser,
  getAllOrders,
  getRevenue,
} = require("../controllers/adminController");
const { protect } = require("../middleware/authMiddleware");
const { admin } = require("../middleware/adminMiddleware");

router.use(protect, admin);

router.get("/dashboard", getDashboardStats);
router.get("/users", getUsers);
router.put("/users/:id/block", toggleBlockUser);
router.delete("/users/:id", deleteUser);
router.get("/orders", getAllOrders);
router.get("/revenue", getRevenue);

module.exports = router;
