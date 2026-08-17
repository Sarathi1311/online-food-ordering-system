const User = require("../models/User");
const Food = require("../models/Food");

// @desc  Get logged-in user's profile
// @route GET /api/users/profile
const getProfile = async (req, res, next) => {
  try {
    res.json(req.user);
  } catch (error) {
    next(error);
  }
};

// @desc  Update logged-in user's profile
// @route PUT /api/users/profile
const updateProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.name = req.body.name || user.name;
    user.phone = req.body.phone || user.phone;
    if (req.body.address) user.address = { ...user.address, ...req.body.address };

    const updated = await user.save();
    res.json(updated);
  } catch (error) {
    next(error);
  }
};

// @desc  Get favorite food items
// @route GET /api/users/favorites
const getFavorites = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).populate("favorites");
    res.json(user.favorites);
  } catch (error) {
    next(error);
  }
};

// @desc  Add a food item to favorites
// @route POST /api/users/favorites/:id
const addFavorite = async (req, res, next) => {
  try {
    const food = await Food.findById(req.params.id);
    if (!food) return res.status(404).json({ message: "Food item not found" });

    const user = await User.findById(req.user._id);
    if (!user.favorites.includes(req.params.id)) {
      user.favorites.push(req.params.id);
      await user.save();
    }
    res.json({ message: "Added to favorites", favorites: user.favorites });
  } catch (error) {
    next(error);
  }
};

// @desc  Remove a food item from favorites
// @route DELETE /api/users/favorites/:id
const removeFavorite = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    user.favorites = user.favorites.filter((f) => f.toString() !== req.params.id);
    await user.save();
    res.json({ message: "Removed from favorites", favorites: user.favorites });
  } catch (error) {
    next(error);
  }
};

module.exports = { getProfile, updateProfile, getFavorites, addFavorite, removeFavorite };
