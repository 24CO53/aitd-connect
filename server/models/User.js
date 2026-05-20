import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  userId: { type: String, required: true, unique: true }, 
  phone: { type: String, required: true },
  rollNo: { type: String, required: true },
  
  // 🛑 NEW: Department field with strict options
  dept: { 
    type: String, 
    required: true,
    enum: ["COMP", "ECOMP", "MECH"] // Only allows these exactly
  },
  
  profilePic: { type: String, default: "" }
  
}, { timestamps: true });

export default mongoose.model("User", userSchema);