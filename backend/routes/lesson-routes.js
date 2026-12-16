const express = require("express");
const lessonControllers = require("../controllers/lesson-controllers");
const { protect, restrictTo } = require("../middlewares/auth-middleware");
const lessonUpload = require("../middlewares/lesson-upload-middleware");

const router = express.Router();

router.get("/lessons", protect, lessonControllers.getAllLessons);

router.get("/lessons/my-lessons", protect, restrictTo("instructor", "admin", "teacher assistant"), lessonControllers.getMyLessons);
// Nested under courses: /api/v1/courses/:courseId/lessons
router
  .route("/courses/:courseId/lessons")
  .get(lessonControllers.getLessonsForCourse)
  .post(protect, restrictTo("instructor", "admin","teacher assistant"), lessonUpload.single("resourceFile"), lessonControllers.createLesson);

// Standalone lesson routes: /api/v1/lessons/:id
router
  .route("/lessons/:id")
  .get(lessonControllers.getLessonById)
  .patch(protect, restrictTo("instructor", "admin","teacher assistant"), lessonControllers.updateLesson)
  .delete(protect, restrictTo("instructor", "admin","teacher assistant"), lessonControllers.deleteLesson);

module.exports = router;