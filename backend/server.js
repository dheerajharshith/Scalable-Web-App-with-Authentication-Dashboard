/* server.js - replace entire file safely via here-string */
require("dotenv").config();
const connectDB = require("./config/db");
const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// connect to MongoDB
connectDB();

const app = express();

// Allow only the frontend dev server
app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());

// import User mongoose model
const User = require("./models/User");

// simple request logger (useful)
app.use((req, res, next) => {
  console.log("=== Incoming Request ===");
  console.log("Method:", req.method);
  console.log("URL:", req.originalUrl);
  console.log("Headers:", req.headers);
  if (req.body && Object.keys(req.body).length) console.log("Body (parsed):", req.body);
  console.log("========================");
  next();
});

// Register
app.post("/api/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ msg: "Please provide name, email, and password" });

    // check if user exists
    const existing = await User.findOne({ email: email.toLowerCase().trim() });
    if (existing) return res.status(400).json({ msg: "User already exists" });

    // hash password
    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(password, salt);

    const newUser = new User({ name, email: email.toLowerCase().trim(), password: hashed });
    await newUser.save();

    const userSafe = { id: newUser._id, name: newUser.name, email: newUser.email, createdAt: newUser.createdAt };
    res.json({ msg: "User registered", user: userSafe });
  } catch (err) {
    console.error("Register error:", err && err.message ? err.message : err);
    res.status(500).json({ msg: "Server error" });
  }
});

// Login
app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ msg: "Please provide email and password" });

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) return res.status(400).json({ msg: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: "Invalid credentials" });

    const payload = { user: { id: user._id, name: user.name, email: user.email } };
    const token = jwt.sign(payload, process.env.JWT_SECRET || "change_this_to_a_long_random_string", { expiresIn: "2h" });
res.json({ msg: "Logged in", token });
  } catch (err) {
    console.error("Login error:", err && err.message ? err.message : err);
    res.status(500).json({ msg: "Server error" });
  }
});

// Auth middleware
function authMiddleware(req, res, next) {
  const authHeader = req.header("Authorization");
  if (!authHeader) return res.status(401).json({ msg: "No token, auth denied" });

  const parts = authHeader.split(" ");
  if (parts.length !== 2 || parts[0] !== "Bearer") return res.status(401).json({ msg: "Invalid token format" });

  const token = parts[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "change_this_to_a_long_random_string");
    req.user = decoded.user; // { id: ... }
    next();
  } catch (err) {
    return res.status(401).json({ msg: "Token is not valid" });
  }
}

// Protected profile route
app.get("/api/profile", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id;
    const user = await User.findById(userId).select("-password");
    if (!user) return res.status(404).json({ msg: "User not found" });
    res.json( user );
  } catch (err) {
    console.error("Profile error:", err && err.message ? err.message : err);
    res.status(500).json({ msg: "Server error" });
  }
});

// list users (for testing)
app.get("/api/users", async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (err) {
    console.error("Users error:", err && err.message ? err.message : err);
    res.status(500).json({ msg: "Server error" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log('Server running on port 5000'));
