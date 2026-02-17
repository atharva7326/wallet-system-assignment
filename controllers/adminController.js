const Wallet = require("../models/Wallet");
const Ledger = require("../models/Ledger");

// CREDIT WALLET
exports.creditWallet = async (req, res) => {
  try {
    const { client_id, amount } = req.body;

    let wallet = await Wallet.findOne({ clientId: client_id });

    if (!wallet) {
      wallet = await Wallet.create({ clientId: client_id, balance: 0 });
    }

    wallet.balance += amount;
    await wallet.save();

    await Ledger.create({
      clientId: client_id,
      type: "CREDIT",
      amount
    });

    res.json({ message: "Wallet credited", balance: wallet.balance });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DEBIT WALLET
exports.debitWallet = async (req, res) => {
  try {
    const { client_id, amount } = req.body;

    const wallet = await Wallet.findOne({ clientId: client_id });
    if (!wallet) return res.status(404).json({ msg: "Wallet not found" });

    if (wallet.balance < amount)
      return res.status(400).json({ msg: "Insufficient balance" });

    wallet.balance -= amount;
    await wallet.save();

    await Ledger.create({
      clientId: client_id,
      type: "DEBIT",
      amount
    });

    res.json({ message: "Wallet debited", balance: wallet.balance });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
