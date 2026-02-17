const Wallet = require("../models/Wallet");
const Order = require("../models/Order");
const Ledger = require("../models/Ledger");
const axios = require("axios");

// CREATE ORDER
exports.createOrder = async (req, res) => {
  try {
    const clientId = req.headers["client-id"];
    const { amount } = req.body;

    // check wallet
    const wallet = await Wallet.findOne({ clientId });
    if (!wallet) return res.status(404).json({ msg: "Wallet not found" });

    if (wallet.balance < amount)
      return res.status(400).json({ msg: "Insufficient balance" });

    // deduct wallet
    wallet.balance -= amount;
    await wallet.save();

    await Ledger.create({
      clientId,
      type: "DEBIT",
      amount
    });

    // create order
    const order = await Order.create({
      clientId,
      amount,
      status: "PENDING"
    });

    // call fulfillment API
    const response = await axios.post(
      "https://jsonplaceholder.typicode.com/posts",
      {
        userId: clientId,
        title: order._id
      }
    );

    // store fulfillment id
    order.fulfillmentId = response.data.id;
    order.status = "SUCCESS";
    await order.save();

    res.json({
      message: "Order created successfully",
      order
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET WALLET BALANCE
exports.getBalance = async (req, res) => {
  try {
    const clientId = req.headers["client-id"];

    const wallet = await Wallet.findOne({ clientId });
    if (!wallet) return res.status(404).json({ msg: "Wallet not found" });

    res.json({
      clientId,
      balance: wallet.balance
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET ORDER DETAILS
exports.getOrder = async (req, res) => {
  try {
    const clientId = req.headers["client-id"];
    const orderId = req.params.id;

    const order = await Order.findOne({ _id: orderId, clientId });
    if (!order) return res.status(404).json({ msg: "Order not found" });

    res.json(order);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
