const express = require("express");
const courseControllers = require("../controllers/course-controllers");
const { protect, restrictTo } = require("../middlewares/auth-middleware");
const upload = require("../middlewares/upload-middleware");

const router = express.Router();

router
  .route("/")
  .get(courseControllers.getAllCourses) // anyone can browse courses
  .post(protect, restrictTo("instructor", "admin"), upload.single("thumbnail"), courseControllers.createCourse);

router
   .get("/my-courses", protect, restrictTo("instructor", "admin", "teacher assistant"), courseControllers.getMyCourses);

router
  .route("/:id")
  .get(courseControllers.getCourseById) // anyone can view a course
  .patch(protect, restrictTo("instructor", "admin", "teacher assistant"), upload.single("thumbnail"), courseControllers.updateCourse)
  .delete(protect, restrictTo("instructor", "admin"), courseControllers.deleteCourse);

module.exports = router;