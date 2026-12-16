const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Please provide your name"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Please provide your email"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, "Please provide a password"],
      minlength: 6,
      select: false, // never return password in queries by default
    },
    role: {
      type: String,
      enum: ["admin", "instructor", "student","teacher assistant",],
      message: "Role must be admin, instructor, student, or teacher assistant",
      default: "student",
    },
    profileImage: {
      type: String,
      default: "default.jpg",
    },
    phone: {
      type: String,
      unique: true,
      default: "not provided",
    },
    
    adminAccessToken: {
  type: String,
  unique: true,
  sparse: true, // allows multiple users to have this field as null/undefined, only admins get a real value
  select: false, // hidden by default, like password
   },
  },
  { timestamps: true }
);

// Hash password before saving
userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 12);
});

// Instance method to check password on login
userSchema.methods.comparePassword = async function (candidatePassword, userPassword) {
  return await bcrypt.compare(candidatePassword, userPassword);
};

module.exports = mongoose.model("User", userSchema);