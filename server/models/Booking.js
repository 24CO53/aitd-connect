import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
  rideId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Ride"
  },
  riderId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  otp: String,        // 🔐 ADD THIS
  status: {
    type: String,
    default: "pending"
  }
}, { timestamps: true });

export default mongoose.model("Booking", bookingSchema);