const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema(
  {
    order: { type: mongoose.Schema.Types.ObjectId, ref: "Order", required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    paymentId: { type: String, required: true },
    amount: { type: Number, required: true },
    method: { type: String, enum: ["COD", "ONLINE"], required: true },
    status: {
      type: String,
      enum: ["Pending", "Processing", "Successful", "Failed", "Refunded"],
      default: "Pending",
    },
    transactionDate: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Payment", paymentSchema);
