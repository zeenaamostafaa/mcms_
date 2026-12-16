require("dotenv").config();
const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const courseRouter = require("./routes/course-routes");
const authRouter = require("./routes/auth-routes");
const enrollmentRouter = require("./routes/enrollment-routes");
const paymentRouter = require("./routes/payment-routes");
const lessonRouter = require("./routes/lesson-routes");
const adminRouter = require("./routes/admin-routes");
const assignmentRouter = require("./routes/assignment-routes");


const app = express();

const allowedOrigins = [process.env.CLIENT_URL, "http://localhost:4200"].filter(Boolean);
app.use(cors({ origin: allowedOrigins }));
app.use(express.json());
app.use(express.static("public", { index: "login.html" }));
app.use("/uploads", express.static("uploads"));

app.use("/api/v1/auth", authRouter);
app.use("/api/v1/courses", courseRouter);
app.use("/api/v1/enrollments", enrollmentRouter);
app.use("/api/v1/payments", paymentRouter);
app.use("/api/v1", lessonRouter); // handles both /courses/:id/lessons and /lessons/:id
app.use("/api/v1/admin", adminRouter);
app.use("/api/v1/assignments", assignmentRouter);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected successfully"))
  .catch((err) => console.error("MongoDB connection error:", err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
const adminTokenRouter = require("./routes/admin-token-routes");
// ...
app.use("/api/v1/admin-tokens", adminTokenRouter);