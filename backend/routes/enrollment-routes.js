const express = require("express");
const enrollmentControllers = require("../controllers/enrollment-controllers");
const { protect, restrictTo } = require("../middlewares/auth-middleware");

const router = express.Router();

router.post("/", protect, restrictTo("student"), enrollmentControllers.enrollInCourse);
router.get("/my-enrollments", protect, restrictTo("student"), enrollmentControllers.getMyEnrollments);
router.patch("/:id", protect, enrollmentControllers.updateProgress);
router.delete("/:id", protect, restrictTo("student"), enrollmentControllers.unenroll);


module.exports = router;