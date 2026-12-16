const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    instructor: {
      type: mongoose.Schema.ObjectId,
      ref: "User",
      required: true,
    },
    thumbnail: {
      type: String,
      default: "default-course.jpg",
    },
    category: {
      type: String,
      enum: ["Web Development", "Data Science", "Design", "Business", "Other"],
      default: "Other",
    },
    price: { type: Number, required: true },
    duration: { type: Number, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Course", courseSchema);