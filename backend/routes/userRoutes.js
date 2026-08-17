const express = require("express");
const router = express.Router();
const {
  getProfile,
  updateProfile,
  getFavorites,
  addFavorite,
  removeFavorite,
} = require("../controllers/userController");
const { protect } = require("../middleware/authMiddleware");

router.get("/profile", protect, getProfile);
router.put("/profile", protect, updateProfile);
router.get("/favorites", protect, getFavorites);
router.post("/favorites/:id", protect, addFavorite);
router.delete("/favorites/:id", protect, removeFavorite);

module.exports = router;
