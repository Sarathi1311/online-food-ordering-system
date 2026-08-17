const Restaurant = require("../models/Restaurant");

// @desc  Get all restaurants (with search / filter / sort)
// @route GET /api/restaurants
const getRestaurants = async (req, res, next) => {
  try {
    const { search, cuisine, sort, isOpen } = req.query;
    const query = {};

    if (search) query.name = { $regex: search, $options: "i" };
    if (cuisine) query.cuisine = { $in: [cuisine] };
    if (isOpen) query.isOpen = isOpen === "true";

    let sortOption = { createdAt: -1 };
    if (sort === "rating") sortOption = { rating: -1 };
    if (sort === "deliveryFee") sortOption = { deliveryFee: 1 };

    const restaurants = await Restaurant.find(query).sort(sortOption);
    res.json(restaurants);
  } catch (error) {
    next(error);
  }
};

// @desc  Get single restaurant
// @route GET /api/restaurants/:id
const getRestaurantById = async (req, res, next) => {
  try {
    const restaurant = await Restaurant.findById(req.params.id);
    if (!restaurant) return res.status(404).json({ message: "Restaurant not found" });
    res.json(restaurant);
  } catch (error) {
    next(error);
  }
};

// @desc  Create restaurant (Admin)
// @route POST /api/restaurants
const createRestaurant = async (req, res, next) => {
  try {
    const restaurant = await Restaurant.create(req.body);
    res.status(201).json(restaurant);
  } catch (error) {
    next(error);
  }
};

// @desc  Update restaurant (Admin)
// @route PUT /api/restaurants/:id
const updateRestaurant = async (req, res, next) => {
  try {
    const restaurant = await Restaurant.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!restaurant) return res.status(404).json({ message: "Restaurant not found" });
    res.json(restaurant);
  } catch (error) {
    next(error);
  }
};

// @desc  Delete restaurant (Admin)
// @route DELETE /api/restaurants/:id
const deleteRestaurant = async (req, res, next) => {
  try {
    const restaurant = await Restaurant.findByIdAndDelete(req.params.id);
    if (!restaurant) return res.status(404).json({ message: "Restaurant not found" });
    res.json({ message: "Restaurant deleted successfully" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getRestaurants,
  getRestaurantById,
  createRestaurant,
  updateRestaurant,
  deleteRestaurant,
};
