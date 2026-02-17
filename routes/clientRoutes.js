const router = require("express").Router();
const client = require("../controllers/clientController");

router.post("/orders", client.createOrder);
router.get("/wallet/balance", client.getBalance);
router.get("/orders/:id", client.getOrder);


module.exports = router;
