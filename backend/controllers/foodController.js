const Food = require("../models/Food");

// @desc  Get all food items (search / filter / sort)
// @route GET /api/foods
const getFoods = async (req, res, next) => {
  try {
    const { search, category, restaurant, isVeg, minPrice, maxPrice, sort } = req.query;
    const query = {};

    if (search) query.name = { $regex: search, $options: "i" };
    if (category) query.category = category;
    if (restaurant) query.restaurant = restaurant;
    if (isVeg) query.isVeg = isVeg === "true";
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    let sortOption = { createdAt: -1 };
    if (sort === "priceLowToHigh") sortOption = { price: 1 };
    if (sort === "priceHighToLow") sortOption = { price: -1 };
    if (sort === "rating") sortOption = { rating: -1 };

    const foods = await Food.find(query).populate("restaurant", "name image isOpen").sort(sortOption);
    res.json(foods);
  } catch (error) {
    next(error);
  }
};

// @desc  Get single food item
// @route GET /api/foods/:id
const getFoodById = async (req, res, next) => {
  try {
    const food = await Food.findById(req.params.id).populate("restaurant", "name image isOpen deliveryFee");
    if (!food) return res.status(404).json({ message: "Food item not found" });
    res.json(food);
  } catch (error) {
    next(error);
  }
};

// @desc  Create food item (Admin)
// @route POST /api/foods
const createFood = async (req, res, next) => {
  try {
    const food = await Food.create(req.body);
    res.status(201).json(food);
  } catch (error) {
    next(error);
  }
};

// @desc  Update food item (Admin)
// @route PUT /api/foods/:id
const updateFood = async (req, res, next) => {
  try {
    const food = await Food.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!food) return res.status(404).json({ message: "Food item not found" });
    res.json(food);
  } catch (error) {
    next(error);
  }
};

// @desc  Delete food item (Admin)
// @route DELETE /api/foods/:id
const deleteFood = async (req, res, next) => {
  try {
    const food = await Food.findByIdAndDelete(req.params.id);
    if (!food) return res.status(404).json({ message: "Food item not found" });
    res.json({ message: "Food item deleted successfully" });
  } catch (error) {
    next(error);
  }
};

module.exports = { getFoods, getFoodById, createFood, updateFood, deleteFood };
