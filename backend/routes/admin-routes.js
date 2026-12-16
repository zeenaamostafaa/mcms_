const express = require("express");
const adminControllers = require("../controllers/admin-controllers");
const { protect, restrictTo } = require("../middlewares/auth-middleware");

const router = express.Router();

// Every route here requires admin role
router.use(protect, restrictTo("admin"));

router.route("/users").get(adminControllers.getAllUsers);
router
  .route("/users/:id")
  .get(adminControllers.getUserById)
  .patch(adminControllers.updateUser)
  .delete(adminControllers.deleteUser);

module.exports = router;