const Enrollment = require("../models/enrollment-model");
const Lesson = require("../models/lesson-model");

exports.enrollInCourse = async (req, res) => {
  try {
    const newEnrollment = await Enrollment.create({
      student: req.user.id,
      course: req.body.courseId,
    });
    res.status(201).json({ status: "success", data: { enrollment: newEnrollment } });
  } catch (err) {
    res.status(400).json({ status: "error", message: err.message });
  }
};

exports.getMyEnrollments = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({ student: req.user.id }).populate("course");
    res.status(200).json({ status: "success", count: enrollments.length, data: { enrollments } });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
};

exports.updateProgress = async (req, res) => {
  try {
    const enrollment = await Enrollment.findByIdAndUpdate(
      req.params.id,
      { progress: req.body.progress },
      { new: true, runValidators: true }
    );
    if (!enrollment) {
      return res.status(404).json({ status: "error", message: "Enrollment not found" });
    }
    res.status(200).json({ status: "success", data: { enrollment } });
  } catch (err) {
    res.status(400).json({ status: "error", message: err.message });
  }
};

exports.unenroll = async (req, res) => {
  try {
    const enrollment = await Enrollment.findByIdAndDelete(req.params.id);
    if (!enrollment) {
      return res.status(404).json({ status: "error", message: "Enrollment not found" });
    }
    res.status(200).json({ status: "success", message: "Unenrolled successfully" });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
};

