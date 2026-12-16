const Course = require("../models/course-model");
const Enrollment = require("../models/enrollment-model");

exports.createCourse = async (req, res) => {
  try {
    const courseData = {
      ...req.body,
      instructor: req.user.id, // comes from the protect middleware
    };
    if (req.file) {
      courseData.thumbnail = req.file.filename;
    }

    const newCourse = await Course.create(courseData);
    res.status(201).json({ status: "success", data: { course: newCourse } });
  } catch (err) {
    res.status(400).json({ status: "error", message: err.message });
  }
};

exports.getAllCourses = async (req, res) => {
  try {
    const filter = {};
    if (req.query.category) filter.category = req.query.category;
    if (req.query.search) filter.title = { $regex: req.query.search, $options: "i" };

    const courses = await Course.find(filter).lean();

    res.status(200).json({ status: "success", count: courses.length, data: { courses } });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
};
exports.getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ status: "error", message: "Course not found" });
    res.status(200).json({ status: "success", data: { course } });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
};

exports.updateCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ status: "error", message: "Course not found" });
    }

    if (
  course.instructor.toString() !== req.user.id &&
  req.user.role !== "admin" &&
  req.user.role !== "teacher assistant"
) {
  return res.status(403).json({ status: "error", message: "You can only edit your own courses" });
}

    const updateData = { ...req.body };
    if (req.file) {
      updateData.thumbnail = req.file.filename;
    }

    const updatedCourse = await Course.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({ status: "success", data: { course: updatedCourse } });
  } catch (err) {
    res.status(400).json({ status: "error", message: err.message });
  }
};

exports.deleteCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ status: "error", message: "Course not found" });
    }

    if (course.instructor.toString() !== req.user.id && req.user.role !== "admin") {
      return res.status(403).json({ status: "error", message: "You can only delete your own courses" });
    }

    await Course.findByIdAndDelete(req.params.id);

    res.status(200).json({
      status: "success",
      message: "Course deleted successfully",
      data: { course },
    });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
};
exports.getMyCourses = async (req, res) => {
  try {
    let courses;

    if (req.user.role === "instructor") {
      courses = await Course.find({ instructor: req.user.id });
    } else {
      // admin and ta can manage every course
      courses = await Course.find();
    }

    res.status(200).json({ status: "success", count: courses.length, data: { courses } });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
};