const AdminToken = require("../models/admin-token-model");

// Only an existing admin can generate a new token for a future admin
exports.generateAdminToken = async (req, res) => {
  try {
    const newToken = await AdminToken.create({
      createdBy: req.user.id,
    });

    res.status(201).json({
      status: "success",
      message: "Share this token with the person you want to make an admin.",
      data: { token: newToken.token },
    });
  } catch (err) {
    res.status(400).json({ status: "error", message: err.message });
  }
};

// Optional: let admins see all tokens they've generated and their status
exports.getAllAdminTokens = async (req, res) => {
  try {
    const tokens = await AdminToken.find().populate("createdBy usedBy", "name email");
    res.status(200).json({ status: "success", count: tokens.length, data: { tokens } });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
};

exports.deleteAdminToken = async (req, res) => {
  try {
    const deleted = await AdminToken.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ status: "error", message: "Token not found" });
    }
    res.status(200).json({ status: "success", message: "Token deleted successfully" });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
};