import express from "express";
import multer from "multer";
import path from "path";
import Product from "../models/Product.js";
import Purchase from "../models/Purchase.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// 📸 Configure Multer Storage for Images
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/"); 
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname)); 
  }
});
const upload = multer({ storage: storage });

// ✅ SELL ITEM (With Image Upload)
router.post("/sell", protect, upload.single("image"), async (req, res) => {
  try {
    let imageUrl = "";
    if (req.file) {
      imageUrl = `/uploads/${req.file.filename}`;
    }

    const product = await Product.create({
      ...req.body, 
      image: imageUrl, 
      sellerId: req.user._id
    });
    res.json(product);
  } catch (err) {
    res.status(500).json({ err: err.message });
  }
});

// ✅ GET ALL AVAILABLE PRODUCTS
router.get("/", async (req, res) => {
  try {
    // 🛑 UPGRADED: Added rollNo and phone to the fetched data
    const products = await Product.find({ status: "available" }) 
      .populate("sellerId", "name rollNo phone email");
    res.json(products);
  } catch (err) {
    res.status(500).json({ err: err.message });
  }
});

// ✅ BUY PRODUCT
router.post("/buy/:productId", protect, async (req, res) => {
  try {
    const product = await Product.findById(req.params.productId);
    if (!product) return res.status(404).json({ msg: "Product not found" });
    if (product.sellerId.toString() === req.user._id.toString()) {
      return res.status(400).json({ msg: "You cannot buy your own item!" });
    }
    if (product.status === "sold") {
      return res.status(400).json({ msg: "This item is already sold." });
    }

    const purchase = await Purchase.create({
      productId: req.params.productId,
      buyerId: req.user._id
    });

    product.status = "sold";
    await product.save();

    res.json({ msg: "Product purchased successfully!", purchase });
  } catch (err) {
    res.status(500).json({ err: err.message });
  }
});

// ✅ MY PURCHASES
router.get("/my-purchases", protect, async (req, res) => {
  try {
    // 🛑 UPGRADED: Deep populate to get the seller's details from the bought product
    const purchases = await Purchase.find({ buyerId: req.user._id })
      .populate({ 
        path: "productId", 
        select: "title description price category condition image status sellerId",
        populate: { path: "sellerId", select: "name rollNo phone" }
      });
    res.json(purchases);
  } catch (err) {
    res.status(500).json({ err: err.message });
  }
});

// ✅ MY PRODUCTS (Items I am selling)
router.get("/my-products", protect, async (req, res) => {
  try {
    const products = await Product.find({ sellerId: req.user._id });
    res.json(products);
  } catch (err) {
    res.status(500).json({ err: err.message });
  }
});

// 🗑️ DELETE A LISTED PRODUCT
router.delete("/product/:id", protect, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ msg: "Product not found" });

    if (product.sellerId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ msg: "Not authorized" });
    }

    await product.deleteOne();
    res.json({ msg: "Product deleted" });
  } catch (err) {
    res.status(500).json({ msg: "Error deleting product" });
  }
});

// 🗑️ DELETE A PURCHASE HISTORY RECORD
router.delete("/purchase/:id", protect, async (req, res) => {
  try {
    const purchase = await Purchase.findById(req.params.id);
    if (!purchase) return res.status(404).json({ msg: "Record not found" });

    if (purchase.buyerId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ msg: "Not authorized" });
    }

    await purchase.deleteOne();
    res.json({ msg: "Purchase record deleted" });
  } catch (err) {
    res.status(500).json({ msg: "Error deleting record" });
  }
});

export default router;