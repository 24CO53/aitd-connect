import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  sellerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  title: String,
  description: String,
  price: Number,
  category: String,
  condition: String, // 🛑 NEW: Add this line!
  image: String,

  status: {
    type: String,
    default: "available"
  }

}, { timestamps: true });

export default mongoose.model("Product", productSchema);