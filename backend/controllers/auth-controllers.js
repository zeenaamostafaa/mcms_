const jwt = require("jsonwebtoken");
const User = require("../models/user-model");
const AdminToken = require("../models/admin-token-model");
const crypto = require("crypto");
const signToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });
};

exports.register = async (req, res) => {
  try {
    const { name, email, password, role, phone, adminToken } = req.body;

    if (role === "admin") {
      if (!adminToken) {
        return res.status(400).json({
          status: "error",
          message: "An admin token is required to register as an admin",
        });
      }

      const foundToken = await AdminToken.findOne({ token: adminToken });

      if (!foundToken) {
        return res.status(400).json({ status: "error", message: "Invalid admin token" });
      }
      if (foundToken.isUsed) {
        return res.status(400).json({ status: "error", message: "This admin token has already been used" });
      }
    }

    const userData = {
      name,
      email,
      password,
      phone,
      role: ["instructor", "teacher assistant", "admin"].includes(role) ? role : "student",
    };

    if (req.file) {
      userData.profileImage = req.file.filename;
    }

    if (role === "admin") {
      userData.adminAccessToken = crypto.randomBytes(20).toString("hex");
    }

    const newUser = await User.create(userData);

    if (role === "admin") {
      await AdminToken.findOneAndUpdate(
        { token: adminToken },
        { isUsed: true, usedBy: newUser._id }
      );
    }

    const token = signToken(newUser._id);
    newUser.password = undefined;

    res.status(201).json({
      status: "success",
      token,
      adminAccessToken: newUser.role === "admin" ? newUser.adminAccessToken : undefined,
      data: { user: newUser },
    });
  
  } catch (err) {
  let message = err.message;

  if (err.name === "ValidationError" && err.errors?.password) {
    message = "Password must be at least 6 characters long.";
  } else if (err.code === 11000) {
    message = "An account with this email already exists.";
  }

  res.status(400).json({ status: "error", message });
}
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        status: "error",
        message: "Please provide email and password",
      });
    }

    const user = await User.findOne({ email }).select("+password");

    if (!user || !(await user.comparePassword(password, user.password))) {
      return res.status(401).json({
        status: "error",
        message: "Incorrect email or password",
      });
    }

    const token = signToken(user._id);
    user.password = undefined;

    res.status(200).json({
      status: "success",
      token,
      data: { user },
    });
  } catch (err) {
    res.status(400).json({ status: "error", message: err.message });
  }
};

exports.adminTokenLogin = async (req, res) => {
  try {
    const { adminAccessToken } = req.body;

    if (!adminAccessToken) {
      return res.status(400).json({
        status: "error",
        message: "Please provide your admin access token",
      });
    }

    const user = await User.findOne({ adminAccessToken, role: "admin" }).select("+adminAccessToken");

    if (!user) {
      return res.status(401).json({
        status: "error",
        message: "Invalid admin access token",
      });
    }

    const token = signToken(user._id);

    res.status(200).json({
      status: "success",
      token,
      data: { user },
    });
  } catch (err) {
    res.status(400).json({ status: "error", message: err.message });
  }
};

exports.getMe = async (req, res) => {
  try {
    res.status(200).json({
      status: "success",
      data: { user: req.user },
    });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
};
exports.updateMe = async (req, res) => {
  try {
    const updates = {};
    if (req.body.name) updates.name = req.body.name;
    if (req.body.phone) updates.phone = req.body.phone;
    if (req.file) updates.profileImage = req.file.filename;

    const updatedUser = await User.findByIdAndUpdate(req.user.id, updates, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      status: "success",
      data: { user: updatedUser },
    });
  } catch (err) {
    res.status(400).json({ status: "error", message: err.message });
  }
};
 
