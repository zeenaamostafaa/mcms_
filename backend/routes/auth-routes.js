const express = require("express");
const authControllers = require("../controllers/auth-controllers");
const upload = require("../middlewares/upload-middleware");
const { protect } = require("../middlewares/auth-middleware");

const router = express.Router();

router.post("/register", upload.single("profileImage"), authControllers.register);
router.post("/login", authControllers.login);
router.get("/me", protect, authControllers.getMe);
router.patch("/update-me", protect, upload.single("profileImage"), authControllers.updateMe);

module.exports = router;