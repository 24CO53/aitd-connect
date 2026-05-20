import mongoose from "mongoose";

const rideSchema = new mongoose.Schema({
  from: { type: String, required: true },
  to: { type: String, required: true },
  date: { type: String, required: true },
  time: { type: String, required: true },
  
  // Connects the ride to specific users in your database
  riderId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  driverId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  
  // Tracks the progress of the ride
  status: { type: String, default: "pending" }, // pending, accepted, completed
  otp: { type: String },

  // 🗺️ This block tells MongoDB to save the exact bus stop coordinates!
  pickupLocation: {
    name: { type: String },
    lat: { type: Number },
    lon: { type: Number }
  }
  
}, { timestamps: true });

export default mongoose.model("Ride", rideSchema);