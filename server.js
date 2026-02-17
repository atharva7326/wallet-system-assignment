const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/walletDB")
.then(()=>console.log("MongoDB connected"))
.catch(err=>console.log(err));

app.use("/admin", require("./routes/adminRoutes"));
app.use("/", require("./routes/clientRoutes"));

app.get("/", (req,res)=>{
  res.send("Wallet API running");
});

app.listen(5000, ()=>{
  console.log("Server running on port 5000");
});
