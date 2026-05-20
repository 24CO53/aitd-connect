import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import multer from "multer"; // 🛑 NEW: Import multer
import path from "path";     // 🛑 NEW: Import path
import User from "../models/User.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// 📸 Configure Multer Storage for Profile Pictures
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/"); 
  },
  filename: function (req, file, cb) {
    cb(null, "profile_" + Date.now() + path.extname(file.originalname)); 
  }
});
const upload = multer({ storage: storage });

// ✅ 1. REGISTER ROUTE
router.post("/register", async (req, res) => {
  try {
    const { name, email, password, userId, phone, rollNo, dept } = req.body;
    const existingUser = await User.findOne({ $or: [{ email }, { userId }] });
    if (existingUser) return res.status(400).json({ msg: "User already exists" });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    await User.create({
      name, email, password: hashedPassword, userId, phone, rollNo, dept
    });

    res.status(201).json({ msg: "User registered successfully" });
  } catch (err) {
    res.status(500).json({ err: err.message });
  }
});

// ✅ 2. LOGIN ROUTE
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: "Invalid credentials" });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "30d" });
    
    res.json({ token, user: { id: user._id, name: user.name, email: user.email } });
  } catch (err) {
    res.status(500).json({ err: err.message });
  }
});

// ✅ 3. GET CURRENT USER PROFILE
router.get("/me", protect, async (req, res) => {
  try {
    const userId = req.user._id || req.user.id; 
    const user = await User.findById(userId).select("-password");
    if (!user) return res.status(404).json({ msg: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ err: err.message });
  }
});

// 📸 4. UPLOAD/UPDATE PROFILE PICTURE
router.put("/profile-pic", protect, upload.single("image"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ msg: "No image uploaded" });

    const imageUrl = `/uploads/${req.file.filename}`;
    const userId = req.user._id || req.user.id;

    // Find the user and update just the profilePic field
    const updatedUser = await User.findByIdAndUpdate(
      userId, 
      { profilePic: imageUrl }, 
      { new: true } // Returns the updated document
    ).select("-password");

    res.json(updatedUser);
  } catch (err) {
    res.status(500).json({ err: err.message });
  }
});

export default router;