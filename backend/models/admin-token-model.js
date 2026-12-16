const mongoose = require("mongoose");
const crypto = require("crypto");

const adminTokenSchema = new mongoose.Schema(
  {
    token: {
      type: String,
      required: true,
      unique: true,
    },
    isUsed: {
      type: Boolean,
      default: false,
    },
    createdBy: {
      type: mongoose.Schema.ObjectId,
      ref: "User",
      required: true,
    },
    usedBy: {
      type: mongoose.Schema.ObjectId,
      ref: "User",
      default: null,
    },
  },
  { timestamps: true }
);

// Auto-generate a random unique token before saving
adminTokenSchema.pre("validate", function () {
  if (!this.token) {
    this.token = crypto.randomBytes(16).toString("hex"); // e.g. "a1b2c3d4e5f6..."
  }
  
});

module.exports = mongoose.model("AdminToken", adminTokenSchema);