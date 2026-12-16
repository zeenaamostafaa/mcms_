const mongoose = require("mongoose");

const lessonSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "A lesson must have a title"],
      trim: true,
    },
    content: {
      type: String,
      required: [true, "A lesson must have content"],
    },
    videoUrl: {
      type: String,
      default: null,
    },
    order: {
      type: Number,
      default: 1,
    },
    course: {
      type: mongoose.Schema.ObjectId,
      ref: "Course",
      required: [true, "A lesson must belong to a course"],
    
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Lesson", lessonSchema);