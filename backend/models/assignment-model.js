const mongoose = require("mongoose");

const assignmentSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.ObjectId, ref: "User", required: true },
    course: { type: mongoose.Schema.ObjectId, ref: "Course", required: true },
    lesson: { type: mongoose.Schema.ObjectId, ref: "Lesson" },
    submissionText: { type: String, required: true },
    fileUrl: { type: String },
    grade: { type: Number, min: 0, max: 100, default: null },
    feedback: { type: String, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Assignment", assignmentSchema);