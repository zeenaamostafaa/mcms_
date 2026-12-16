const express = require("express");
const paymentControllers = require("../controllers/payment-controllers");
const { protect, restrictTo } = require("../middlewares/auth-middleware");

const router = express.Router();

router.post("/create-checkout-session", protect, restrictTo("student"), paymentControllers.createCheckoutSession);

module.exports = router;