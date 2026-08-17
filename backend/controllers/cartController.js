const Cart = require("../models/Cart");
const Food = require("../models/Food");
const Restaurant = require("../models/Restaurant");

const TAX_RATE = 0.05; // 5% tax

const recalculate = async (cart) => {
  cart.subtotal = cart.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  cart.tax = Math.round(cart.subtotal * TAX_RATE);
  cart.discount = cart.subtotal > 500 ? 50 : 0;

  let deliveryFee = 0;
  if (cart.restaurant) {
    const restaurant = await Restaurant.findById(cart.restaurant);
    deliveryFee = restaurant ? restaurant.deliveryFee : 40;
  }
  cart.deliveryFee = cart.items.length > 0 ? deliveryFee : 0;
  cart.total = cart.subtotal + cart.deliveryFee + cart.tax - cart.discount;
  return cart;
};

// @desc  Get logged-in user's cart
// @route GET /api/cart
const getCart = async (req, res, next) => {
  try {
    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      cart = await Cart.create({ user: req.user._id, items: [] });
    }
    res.json(cart);
  } catch (error) {
    next(error);
  }
};

// @desc  Add item to cart
// @route POST /api/cart
const addToCart = async (req, res, next) => {
  try {
    const { foodId, quantity = 1 } = req.body;
    const food = await Food.findById(foodId);
    if (!food) return res.status(404).json({ message: "Food item not found" });
    if (!food.isAvailable) return res.status(400).json({ message: "This food item is currently unavailable" });

    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) cart = new Cart({ user: req.user._id, items: [] });

    // Enforce single-restaurant cart (typical food-delivery UX)
    if (cart.items.length > 0 && cart.restaurant && cart.restaurant.toString() !== food.restaurant.toString()) {
      return res.status(400).json({
        message: "Your cart contains items from another restaurant. Clear the cart to add items from this restaurant.",
      });
    }
    cart.restaurant = food.restaurant;

    const existingItem = cart.items.find((i) => i.food.toString() === foodId);
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.items.push({
        food: food._id,
        name: food.name,
        price: food.price,
        image: food.image,
        quantity,
      });
    }

    await recalculate(cart);
    await cart.save();
    res.status(201).json(cart);
  } catch (error) {
    next(error);
  }
};

// @desc  Update quantity of a cart item
// @route PUT /api/cart/:itemId
const updateCartItem = async (req, res, next) => {
  try {
    const { quantity } = req.body;
    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    const item = cart.items.id(req.params.itemId);
    if (!item) return res.status(404).json({ message: "Cart item not found" });

    if (quantity <= 0) {
      item.deleteOne();
    } else {
      item.quantity = quantity;
    }

    if (cart.items.length === 0) cart.restaurant = undefined;

    await recalculate(cart);
    await cart.save();
    res.json(cart);
  } catch (error) {
    next(error);
  }
};

// @desc  Remove item from cart
// @route DELETE /api/cart/:itemId
const removeCartItem = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    cart.items = cart.items.filter((i) => i._id.toString() !== req.params.itemId);
    if (cart.items.length === 0) cart.restaurant = undefined;

    await recalculate(cart);
    await cart.save();
    res.json(cart);
  } catch (error) {
    next(error);
  }
};

// @desc  Clear entire cart
// @route DELETE /api/cart
const clearCart = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    cart.items = [];
    cart.restaurant = undefined;
    await recalculate(cart);
    await cart.save();
    res.json(cart);
  } catch (error) {
    next(error);
  }
};

module.exports = { getCart, addToCart, updateCartItem, removeCartItem, clearCart };
