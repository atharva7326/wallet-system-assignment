const mongoose = require("mongoose");

const ledgerSchema = new mongoose.Schema({
  clientId: String,
  type: String, // CREDIT or DEBIT
  amount: Number,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Ledger", ledgerSchema);
