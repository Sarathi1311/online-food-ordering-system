// Seed script: populates MongoDB with sample admin, customers, restaurants and food.
// Run with: npm run seed   (make sure MONGO_URI is set in backend/.env)

const dotenv = require("dotenv");
dotenv.config({ path: require("path").join(__dirname, "..", ".env") });

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const User = require("../models/User");
const Restaurant = require("../models/Restaurant");
const Category = require("../models/Category");
const Food = require("../models/Food");

const categories = [
  { name: "Pizza", description: "Cheesy Italian pizzas" },
  { name: "Burger", description: "Juicy grilled burgers" },
  { name: "Biryani", description: "Aromatic layered rice" },
  { name: "Indian", description: "Classic Indian curries" },
  { name: "Chinese", description: "Indo-Chinese favourites" },
  { name: "Desserts", description: "Sweet treats" },
  { name: "Beverages", description: "Refreshing drinks" },
  { name: "Snacks", description: "Quick bites" },
];

const restaurantsData = [
  {
    name: "Spice Garden",
    description: "Authentic North & South Indian cuisine made with love.",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0",
    address: "12 MG Road, Chennai",
    cuisine: ["Indian", "Biryani"],
    rating: 4.5,
    deliveryTime: "30-40 mins",
    deliveryFee: 40,
    minimumOrder: 150,
  },
  {
    name: "Chennai Bites",
    description: "Traditional Tamil Nadu breakfast and tiffin specialists.",
    image: "https://images.unsplash.com/photo-1630383249896-92485f6f9b3c",
    address: "45 Anna Salai, Chennai",
    cuisine: ["Indian", "Snacks"],
    rating: 4.3,
    deliveryTime: "20-30 mins",
    deliveryFee: 30,
    minimumOrder: 100,
  },
  {
    name: "Royal Biryani",
    description: "Slow-cooked dum biryani in every variety you can imagine.",
    image: "https://images.unsplash.com/photo-1563379091339-03246963d96c",
    address: "78 Poonamallee High Road, Chennai",
    cuisine: ["Biryani", "Indian"],
    rating: 4.7,
    deliveryTime: "35-45 mins",
    deliveryFee: 45,
    minimumOrder: 200,
  },
  {
    name: "South Indian Kitchen",
    description: "Dosas, idlis and filter coffee made fresh all day.",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc",
    address: "9 T Nagar Main Road, Chennai",
    cuisine: ["Indian", "Snacks"],
    rating: 4.4,
    deliveryTime: "25-35 mins",
    deliveryFee: 35,
    minimumOrder: 100,
  },
  {
    name: "Urban Burger House",
    description: "American-style burgers, fries and shakes.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd",
    address: "22 OMR, Chennai",
    cuisine: ["Burger", "Pizza"],
    rating: 4.2,
    deliveryTime: "20-30 mins",
    deliveryFee: 40,
    minimumOrder: 150,
  },
];

const foodTemplates = [
  { name: "Chicken Biryani", category: "Biryani", price: 220, isVeg: false, image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0" },
  { name: "Paneer Biryani", category: "Biryani", price: 200, isVeg: true, image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0" },
  { name: "Masala Dosa", category: "Indian", price: 90, isVeg: true, image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976" },
  { name: "Idli Sambar", category: "Indian", price: 60, isVeg: true, image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc" },
  { name: "Chicken Burger", category: "Burger", price: 150, isVeg: false, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd" },
  { name: "Paneer Pizza", category: "Pizza", price: 250, isVeg: true, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591" },
  { name: "Veg Fried Rice", category: "Chinese", price: 140, isVeg: true, image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b" },
  { name: "Chicken Noodles", category: "Chinese", price: 160, isVeg: false, image: "https://images.unsplash.com/photo-1585032226651-759b368d7246" },
  { name: "Gulab Jamun", category: "Desserts", price: 70, isVeg: true, image: "https://images.unsplash.com/photo-1601303516361-8e5448a30706" },
  { name: "Fresh Lime Juice", category: "Beverages", price: 50, isVeg: true, image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859" },
  { name: "Chilli Paneer", category: "Chinese", price: 180, isVeg: true, image: "https://images.unsplash.com/photo-1626777553635-be9814bb43d3" },
  { name: "Mutton Biryani", category: "Biryani", price: 280, isVeg: false, image: "https://images.unsplash.com/photo-1642821373181-696a54913e93" },
  { name: "Veg Burger", category: "Burger", price: 110, isVeg: true, image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add" },
  { name: "Margherita Pizza", category: "Pizza", price: 220, isVeg: true, image: "https://images.unsplash.com/photo-1548365328-8b849e6c7ce8" },
  { name: "Butter Chicken", category: "Indian", price: 240, isVeg: false, image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe" },
  { name: "Paneer Butter Masala", category: "Indian", price: 210, isVeg: true, image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7" },
  { name: "Samosa (2 pcs)", category: "Snacks", price: 40, isVeg: true, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950" },
  { name: "Masala Chai", category: "Beverages", price: 30, isVeg: true, image: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f" },
  { name: "Rasmalai", category: "Desserts", price: 80, isVeg: true, image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84" },
  { name: "Chicken 65", category: "Snacks", price: 170, isVeg: false, image: "https://images.unsplash.com/photo-1626082927389-6cd097cee6a6" },
  { name: "Veg Spring Rolls", category: "Snacks", price: 120, isVeg: true, image: "https://images.unsplash.com/photo-1544025162-d76694265947" },
];

const run = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB for seeding...");

    await Promise.all([
      User.deleteMany({}),
      Restaurant.deleteMany({}),
      Category.deleteMany({}),
      Food.deleteMany({}),
    ]);
    console.log("Cleared existing data");

    const salt = await bcrypt.genSalt(10);
    const adminPassword = await bcrypt.hash("Admin@123", salt);
    const customerPassword = await bcrypt.hash("Customer@123", salt);

    await User.create({
      name: "Admin User",
      email: "admin@foodhub.com",
      phone: "9999999999",
      password: adminPassword,
      role: "admin",
      address: { street: "Admin HQ", city: "Chennai", state: "Tamil Nadu", pincode: "600001" },
    });

    const customerNames = [
      { name: "Sarathi R", email: "sarathi@example.com" },
      { name: "Priya Kumar", email: "priya@example.com" },
      { name: "Arun Vel", email: "arun@example.com" },
    ];
    for (const c of customerNames) {
      await User.create({
        name: c.name,
        email: c.email,
        phone: "9876543210",
        password: customerPassword,
        role: "customer",
        address: { street: "12 Main Street", city: "Chennai", state: "Tamil Nadu", pincode: "600002" },
      });
    }
    console.log("Created 1 admin + 3 customer accounts");

    await Category.insertMany(categories);
    console.log(`Created ${categories.length} categories`);

    const restaurants = await Restaurant.insertMany(restaurantsData);
    console.log(`Created ${restaurants.length} restaurants`);

    const foodDocs = [];
    restaurants.forEach((restaurant, idx) => {
      // give each restaurant a slice of the food templates so we get 20+ items total
      const slice = foodTemplates.slice(idx * 4, idx * 4 + 6);
      slice.forEach((f) => {
        foodDocs.push({
          restaurant: restaurant._id,
          category: f.category,
          name: f.name,
          description: `Delicious ${f.name} prepared fresh at ${restaurant.name}.`,
          price: f.price,
          image: f.image,
          isVeg: f.isVeg,
          rating: (4 + Math.random()).toFixed(1),
          isAvailable: true,
        });
      });
    });
    await Food.insertMany(foodDocs);
    console.log(`Created ${foodDocs.length} food items`);

    console.log("\nSeed completed successfully!");
    console.log("--------------------------------------");
    console.log("Admin login  -> admin@foodhub.com / Admin@123");
    console.log("Customer login -> sarathi@example.com / Customer@123");
    console.log("--------------------------------------");

    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error);
    process.exit(1);
  }
};

run();
