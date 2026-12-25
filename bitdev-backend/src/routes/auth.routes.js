const express = require("express");
const router = express.Router();
const authController = require("../controllers/auth.controller");
const { requireAuth } = require("../middleware/auth.middleware");

router.post("/register", authController.register);
router.post("/login", authController.login);
router.get("/me", authController.me);
router.post("/claim-bonus", requireAuth, authController.claimBonus);

module.exports = router;
