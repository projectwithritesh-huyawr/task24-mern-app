const crypto = require("crypto");
const express = require("express");
const router = express.Router();

function makeToken(email) {
  const payload = Buffer.from(
    JSON.stringify({ email, iat: Date.now() })
  ).toString("base64url");
  const sig = crypto
    .createHmac("sha256", process.env.JWT_SECRET || "capstone-secret")
    .update(payload)
    .digest("base64url");
  return `${payload}.${sig}`;
}

function hashPassword(password) {
  return crypto
    .createHash("sha256")
    .update(String(password || ""))
    .digest("hex");
}

router.post("/register", (req, res) => {
  const { name, email, password } = req.body || {};
  if (!email || !password) {
    return res
      .status(400)
      .json({ status: "error", message: "Email aur password required hai" });
  }

  return res.status(201).json({
    status: "success",
    message: "Account created successfully",
    user: {
      name: name || "User",
      email,
      passwordHash: hashPassword(password),
    },
    token: makeToken(email),
  });
});

router.post("/login", (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res
      .status(400)
      .json({ status: "error", message: "Email aur password required hai" });
  }

  return res.json({
    status: "success",
    message: "Login successful",
    user: { email },
    token: makeToken(email),
  });
});

module.exports = router;