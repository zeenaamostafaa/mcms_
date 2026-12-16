const fs = require("fs");
const path = require("path");

// Vercel functions can only write to /tmp; files there do not persist between deployments or instances.
const UPLOAD_DIR = process.env.VERCEL ? "/tmp/uploads" : path.join(__dirname, "uploads");

fs.mkdirSync(UPLOAD_DIR, { recursive: true });

module.exports = { UPLOAD_DIR };
