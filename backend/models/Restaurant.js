const mongoose = require("mongoose");

const restaurantSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    image: { type: String, default: "" },
    address: { type: String, required: true },
    cuisine: [{ type: String }],
    rating: { type: Number, default: 4.0, min: 0, max: 5 },
    deliveryTime: { type: String, default: "30-40 mins" },
    deliveryFee: { type: Number, default: 40 },
    minimumOrder: { type: Number, default: 100 },
    openingHours: { type: String, default: "10:00 AM - 11:00 PM" },
    isOpen: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Restaurant", restaurantSchema);
