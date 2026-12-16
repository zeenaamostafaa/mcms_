const express = require("express");
const adminTokenControllers = require("../controllers/admin-token-controllers");
const { protect, restrictTo } = require("../middlewares/auth-middleware");

const router = express.Router();

router.use(protect, restrictTo("admin")); // only existing admins can reach these routes

router.post("/", adminTokenControllers.generateAdminToken);
router.get("/", adminTokenControllers.getAllAdminTokens);
router.delete("/:id", adminTokenControllers.deleteAdminToken);

module.exports = router;