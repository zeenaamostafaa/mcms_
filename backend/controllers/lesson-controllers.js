const Lesson = require("../models/lesson-model");
const Course = require("../models/course-model");

exports.createLesson = async (req, res) => {
  try {
    const course = await Course.findById(req.params.courseId);
    if (!course) {
      return res.status(404).json({ status: "error", message: "Course not found" });
    }

   if (
  course.instructor.toString() !== req.user.id &&
  req.user.role !== "admin" &&
  req.user.role !== "teacher assistant"
) {
  return res.status(403).json({ status: "error", message: "You can only add lessons to your own courses" });
}

    const newLesson = await Lesson.create({
  title: req.body.title,
  content: req.body.content,
  videoUrl: req.body.videoUrl || null,
  order: req.body.order || 1,
  course: req.params.courseId,
});

    res.status(201).json({ status: "success", data: { lesson: newLesson } });
  } catch (err) {
    res.status(400).json({ status: "error", message: err.message });
  }
};

exports.getLessonsForCourse = async (req, res) => {
  try {
    const lessons = await Lesson.find({ course: req.params.courseId }).sort("order");
    res.status(200).json({ status: "success", count: lessons.length, data: { lessons } });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
};

exports.getLessonById = async (req, res) => {
  try {
    const lesson = await Lesson.findById(req.params.id);
    if (!lesson) {
      return res.status(404).json({ status: "error", message: "Lesson not found" });
    }
    res.status(200).json({ status: "success", data: { lesson } });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
};

exports.updateLesson = async (req, res) => {
  try {
    const lesson = await Lesson.findById(req.params.id).populate("course");
    if (!lesson) {
      return res.status(404).json({ status: "error", message: "Lesson not found" });
    }

    if (
  lesson.course.instructor.toString() !== req.user.id &&
  req.user.role !== "admin" &&
  req.user.role !== "teacher assistant"
) {
  return res.status(403).json({ status: "error", message: "You can only edit lessons in your own courses" });
}

    const updatedLesson = await Lesson.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({ status: "success", data: { lesson: updatedLesson } });
  } catch (err) {
    res.status(400).json({ status: "error", message: err.message });
  }
};

exports.deleteLesson = async (req, res) => {
  try {
    const lesson = await Lesson.findById(req.params.id).populate("course");
    if (!lesson) {
      return res.status(404).json({ status: "error", message: "Lesson not found" });
    }

    if (
  lesson.course.instructor.toString() !== req.user.id &&
  req.user.role !== "admin" &&
  req.user.role !== "teacher assistant"
) {
  return res.status(403).json({ status: "error", message: "You can only delete lessons in your own courses" });
}

    await Lesson.findByIdAndDelete(req.params.id);

    res.status(200).json({ status: "success", message: "Lesson deleted successfully" });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
};

const Enrollment = require("../models/enrollment-model"); // add this import at the top of the file

exports.getAllLessons = async (req, res) => {
  try {
    // Admin, teacher assistant, and Instructor can see everything
    if (["admin", "teacher assistant", "instructor"].includes(req.user.role)) {
      const lessons = await Lesson.find().populate("course", "title instructor");
      return res.status(200).json({ status: "success", count: lessons.length, data: { lessons } });
    }

    // Student: only lessons from courses they're enrolled in
    const enrollments = await Enrollment.find({ student: req.user.id });
    const enrolledCourseIds = enrollments.map((e) => e.course);

    const lessons = await Lesson.find({ course: { $in: enrolledCourseIds } }).populate("course", "title instructor");

    res.status(200).json({ status: "success", count: lessons.length, data: { lessons } });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
};

exports.getMyLessons = async (req, res) => {
  try {
    let lessons;

    if (req.user.role === "instructor") {
      const myCourses = await Course.find({ instructor: req.user.id }).select("_id");
      const myCourseIds = myCourses.map((c) => c._id);
      lessons = await Lesson.find({ course: { $in: myCourseIds } }).populate("course", "title");
    } else {
      // admin and Teacher Assistant can manage all lessons
      lessons = await Lesson.find().populate("course", "title");
    }

    res.status(200).json({ status: "success", count: lessons.length, data: { lessons } });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
};