import express from "express";
import Ride from "../models/Ride.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// 🚗 1. RIDER: Request a ride
router.post("/request", protect, async (req, res) => {
  try {
    const ride = await Ride.create({
      ...req.body,
      riderId: req.user._id,
      status: "pending"
    });
    res.json({ msg: "Ride requested successfully", ride });
  } catch (err) {
    res.status(500).json({ err: err.message });
  }
});

// 👁️ 2. DRIVER: Get all pending requests
router.get("/pending", async (req, res) => {
  try {
    // 🛑 UPGRADED: Added rollNo and phone
    const rides = await Ride.find({ status: "pending" })
      .populate("riderId", "name rollNo phone dept"); 
    res.json(rides);
  } catch (err) {
    res.status(500).json({ err: err.message });
  }
});

// ✅ 3. DRIVER: Accept a ride request
router.post("/accept/:rideId", protect, async (req, res) => {
  try {
    const ride = await Ride.findById(req.params.rideId);

    if (!ride) return res.status(404).json({ msg: "Ride not found" });
    if (ride.status !== "pending") return res.status(400).json({ msg: "Ride already accepted" });
    if (ride.riderId.toString() === req.user._id.toString()) {
      return res.status(400).json({ msg: "You cannot accept your own ride request." });
    }

    const otp = Math.floor(1000 + Math.random() * 9000).toString();

    ride.driverId = req.user._id;
    ride.status = "accepted";
    ride.otp = otp;
    await ride.save();

    ride.otp = undefined; // Hide OTP from driver response

    res.json({ msg: "Ride accepted! Ask the rider for the OTP when you drop them off.", ride });
  } catch (err) {
    res.status(500).json({ err: err.message });
  }
});

// 🔐 4. DRIVER: Verify OTP to Complete Ride
router.post("/verify-otp", protect, async (req, res) => {
  try {
    const { rideId, otp } = req.body;
    const ride = await Ride.findById(rideId);

    if (!ride) return res.status(404).json({ msg: "Ride not found" });
    if (ride.driverId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ msg: "Not authorized to complete this ride" });
    }
    if (ride.otp !== otp) return res.status(400).json({ msg: "Invalid OTP" });

    ride.status = "completed";
    await ride.save();

    res.json({ msg: "Ride completed successfully!" });
  } catch (err) {
    res.status(500).json({ err: err.message });
  }
});

// 📜 5. HISTORY: Get My Requests (As a Rider)
router.get("/my-requests", protect, async (req, res) => {
  try {
    // 🛑 UPGRADED: Added rollNo and phone
    const rides = await Ride.find({ riderId: req.user._id })
      .populate("driverId", "name rollNo phone email");
    res.json(rides);
  } catch (err) {
    res.status(500).json({ msg: "Error fetching requests" });
  }
});

// 📜 6. HISTORY: Get My Drives (As a Driver)
router.get("/my-drives", protect, async (req, res) => {
  try {
    // 🛑 UPGRADED: Added rollNo and phone
    const rides = await Ride.find({ driverId: req.user._id })
      .populate("riderId", "name rollNo phone email")
      .select("-otp"); // Hide OTP
    res.json(rides);
  } catch (err) {
    res.status(500).json({ msg: "Error fetching drives" });
  }
});

// 🗑️ 7. DELETE A RIDE
router.delete("/:id", protect, async (req, res) => {
  try {
    const ride = await Ride.findById(req.params.id);
    if (!ride) return res.status(404).json({ msg: "Ride not found" });

    if (ride.riderId.toString() !== req.user._id.toString() && 
        ride.driverId?.toString() !== req.user._id.toString()) {
      return res.status(401).json({ msg: "Not authorized to delete this ride" });
    }

    await ride.deleteOne();
    res.json({ msg: "Ride deleted successfully" });
  } catch (err) {
    res.status(500).json({ msg: "Error deleting ride" });
  }
});

export default router;