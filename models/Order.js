const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  clientId: String,
  amount: Number,
  status: { type: String, default: "PENDING" },
  fulfillmentId: String
}, { timestamps: true });

module.exports = mongoose.model("Order", orderSchema);
