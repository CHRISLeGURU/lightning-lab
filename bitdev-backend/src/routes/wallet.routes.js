const express = require("express");
const router = express.Router();
const walletController = require("../controllers/wallet.controller");
const { requireAuth } = require("../middleware/auth.middleware");

router.get("/balance", requireAuth, walletController.getBalance);

module.exports = router;
