const router = require("express").Router();
const admin = require("../controllers/adminController");

router.post("/wallet/credit", admin.creditWallet);
router.post("/wallet/debit", admin.debitWallet);

module.exports = router;
