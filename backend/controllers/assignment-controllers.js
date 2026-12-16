const Assignment = require("../models/assignment-model");

exports.submitAssignment = async (req, res) => {
  try {
    const assignmentData = {
      student: req.user.id,
      course: req.body.courseId,
      lesson: req.body.lessonId || undefined,
      submissionText: req.body.submissionText,
    };
    if (req.file) {
      assignmentData.fileUrl = req.file.filename;
    }

    const newAssignment = await Assignment.create(assignmentData);
    res.status(201).json({ status: "success", data: { assignment: newAssignment } });
  } catch (err) {
    res.status(400).json({ status: "error", message: err.message });
  }
};

exports.getMySubmissions = async (req, res) => {
  try {
    const submissions = await Assignment.find({ student: req.user.id }).populate("course", "title");
    res.status(200).json({ status: "success", count: submissions.length, data: { submissions } });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
};

exports.getSubmissionsForCourse = async (req, res) => {
  try {
    const submissions = await Assignment.find({ course: req.params.courseId })
      .populate("student", "name email")
      .populate("course", "title");
    res.status(200).json({ status: "success", count: submissions.length, data: { submissions } });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
};

exports.gradeSubmission = async (req, res) => {
  try {
    const updated = await Assignment.findByIdAndUpdate(
      req.params.id,
      { grade: req.body.grade, feedback: req.body.feedback },
      { new: true, runValidators: true }
    );
    if (!updated) {
      return res.status(404).json({ status: "error", message: "Submission not found" });
    }
    res.status(200).json({ status: "success", data: { assignment: updated } });
  } catch (err) {
    res.status(400).json({ status: "error", message: err.message });
  }
};