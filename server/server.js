import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import path from "path"; // 🛑 NEW: Required to handle folder paths
import { fileURLToPath } from "url"; // 🛑 NEW: Required for ES modules

import authRoutes from "./routes/auth.js";
import rideRoutes from "./routes/rides.js";
import marketplaceRoutes from "./routes/marketplace.js";

// 🛑 NEW: Setup to recreate __dirname since it's not available by default in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// 🛑 NEW: This makes the 'uploads' folder publicly accessible to the frontend
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/rides", rideRoutes);
app.use("/api/marketplace", marketplaceRoutes);

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

app.get("/", (req, res) => {
  res.send("API Running");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));