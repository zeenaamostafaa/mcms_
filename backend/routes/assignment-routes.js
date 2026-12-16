const express = require("express");
const assignmentControllers = require("../controllers/assignment-controllers");
const { protect, restrictTo } = require("../middlewares/auth-middleware");
const upload = require("../middlewares/upload-middleware");

const router = express.Router();

router.post("/", protect, restrictTo("student"), upload.single("file"), assignmentControllers.submitAssignment);
router.get("/my-submissions", protect, restrictTo("student"), assignmentControllers.getMySubmissions);
router.get("/course/:courseId", protect, restrictTo("instructor", "admin", "teacher assistant"), assignmentControllers.getSubmissionsForCourse);
router.patch("/:id/grade", protect, restrictTo("instructor", "admin", "teacher assistant"), assignmentControllers.gradeSubmission);

module.exports = router;