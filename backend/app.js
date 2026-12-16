const path = require("path");

require("dotenv").config({
  path: [path.join(__dirname, ".env"), path.join(__dirname, "..", ".env.development.local")],
  quiet: true,
});

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const { UPLOAD_DIR } = require("./upload-dir");
const courseRouter = require("./routes/course-routes");
const authRouter = require("./routes/auth-routes");
const enrollmentRouter = require("./routes/enrollment-routes");
const paymentRouter = require("./routes/payment-routes");
const lessonRouter = require("./routes/lesson-routes");
const adminRouter = require("./routes/admin-routes");
const assignmentRouter = require("./routes/assignment-routes");
const adminTokenRouter = require("./routes/admin-token-routes");

const MONGO_URI = process.env.MONGO_URI || process.env.MONGODB_URI;

// Serverless invocations reuse the module between requests, so cache the connection.
let connectionPromise = null;
function connectDB() {
  if (mongoose.connection.readyState === 1) return Promise.resolve();
  if (!MONGO_URI) return Promise.reject(new Error("MONGODB_URI is not configured"));
  if (!connectionPromise) {
    connectionPromise = mongoose
      .connect(MONGO_URI, { serverSelectionTimeoutMS: 10000 })
      .then(() => console.log("MongoDB connected successfully"))
      .catch((err) => {
        connectionPromise = null;
        throw err;
      });
  }
  return connectionPromise;
}

const app = express();
app.set("trust proxy", 1);

const allowedOrigins = [process.env.CLIENT_URL, "http://localhost:4200"].filter(Boolean);
app.use(cors({ origin: allowedOrigins }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public"), { index: "login.html" }));
app.use("/uploads", express.static(UPLOAD_DIR));

app.use("/api", async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    console.error("MongoDB connection error:", err.message);
    res.status(503).json({ status: "error", message: "Database is unavailable. Please try again." });
  }
});

app.use("/api/v1/auth", authRouter);
app.use("/api/v1/courses", courseRouter);
app.use("/api/v1/enrollments", enrollmentRouter);
app.use("/api/v1/payments", paymentRouter);
app.use("/api/v1", lessonRouter); // handles both /courses/:id/lessons and /lessons/:id
app.use("/api/v1/admin", adminRouter);
app.use("/api/v1/assignments", assignmentRouter);
app.use("/api/v1/admin-tokens", adminTokenRouter);

app.use((err, req, res, next) => {
  const status = err.name === "MulterError" || /only .* allowed/i.test(err.message) ? 400 : 500;
  res.status(status).json({ status: "error", message: err.message });
});

module.exports = { app, connectDB };
