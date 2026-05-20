import { useEffect, useState } from "react";
import axios from "axios";

export default function BuyItems() {
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/marketplace");
      setProducts(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleBuy = async (productId) => {
    if (!window.confirm("Are you sure you want to buy this item?")) return;
    
    try {
      const token = localStorage.getItem("token");

      await axios.post(
        `http://localhost:5000/api/marketplace/buy/${productId}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert("Product purchased successfully!");
      fetchProducts(); 

    } catch (err) {
      console.log(err);
      alert(err.response?.data?.msg || "Purchase failed");
    }
  };

  return (
    <div style={{ width: "100%" }}>
      <h3 style={{ marginBottom: "20px", color: "white" }}>Available Items</h3>

      {products.length === 0 ? (
        <p style={{ color: "#aaa" }}>No items for sale right now.</p>
      ) : (
        <div style={styles.listContainer}>
          {products.map((p) => (
            <div key={p._id} style={styles.card}>
              
              {/* 📸 Image Section */}
              {p.image ? (
                <div style={styles.imageWrapper}>
                  <img 
                    src={`http://localhost:5000${p.image}`} 
                    alt={p.title} 
                    style={styles.image} 
                  />
                </div>
              ) : (
                <div style={styles.placeholderImage}>
                  <span style={{ color: "#555", fontSize: "40px" }}>📷</span>
                </div>
              )}

              {/* 🏷️ Item Details Section */}
              <div style={styles.cardBody}>
                <div style={styles.headerRow}>
                  <h4 style={styles.title}>{p.title}</h4>
                  <h3 style={styles.price}>₹{p.price}</h3>
                </div>

                <p style={styles.description}>{p.description}</p>

                {/* Badges for Category and Condition */}
                <div style={styles.badgeContainer}>
                  <span style={styles.badgeCategory}>{p.category}</span>
                  <span style={styles.badgeCondition}>{p.condition || "Good"}</span>
                </div>
                
                {/* 🛑 SELLER PREVIEW INFO */}
                <div style={styles.sellerPreviewBox}>
                  <p style={styles.sellerPreviewHeader}>SELLER INFO</p>
                  <p style={styles.sellerPreviewText}>
                    👤 {p.sellerId?.name || "Unknown"} | 🆔 {p.sellerId?.rollNo || "N/A"}
                  </p>
                </div>

                <button style={styles.buyBtn} onClick={() => handleBuy(p._id)}>
                   Buy Item
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// 🎨 Sleek Dark UI Styles (Full Width, Shorter Height)
const styles = {
  listContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "20px", // Spacing between cards
    paddingBottom: "20px"
  },
  card: {
    background: "#1a1a1a",
    borderRadius: "15px",
    overflow: "hidden",
    boxShadow: "0 4px 15px rgba(0,0,0,0.3)",
    border: "1px solid #333",
    width: "100%", // 🛑 Full width restored
    display: "flex",
    flexDirection: "column"
  },
  imageWrapper: {
    width: "100%",
    height: "250px", // 🛑 Decreased height to make the card more compact/squarish
    background: "#111", // Dark background to fill empty space elegantly
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    borderBottom: "1px solid #333"
  },
  image: {
    width: "100%",
    height: "100%",
    objectFit: "contain", // 🛑 Shrinks the whole image to fit inside the 250px box without cropping!
  },
  placeholderImage: {
    width: "100%",
    height: "250px",
    background: "#222",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    borderBottom: "1px solid #333"
  },
  cardBody: {
    padding: "20px", // Restored full padding
    display: "flex",
    flexDirection: "column",
    flex: 1
  },
  headerRow: {
    display: "flex", 
    justifyContent: "space-between", // Restored side-by-side title and price
    alignItems: "center",
    marginBottom: "5px"
  },
  title: {
    margin: "0", 
    fontSize: "20px",
    color: "white"
  },
  price: {
    margin: "0", 
    color: "#ff9500",
    fontSize: "22px",
    fontWeight: "bold"
  },
  description: {
    margin: "5px 0 15px 0", 
    color: "#aaa", 
    fontSize: "14px",
    lineHeight: "1.4"
  },
  badgeContainer: {
    display: "flex", 
    gap: "10px", 
    marginBottom: "15px"
  },
  badgeCategory: {
    background: "#333",
    padding: "5px 10px",
    borderRadius: "8px",
    fontSize: "12px",
    color: "#fff",
    border: "1px solid #444"
  },
  badgeCondition: {
    background: "rgba(255, 149, 0, 0.1)",
    padding: "5px 10px",
    borderRadius: "8px",
    fontSize: "12px",
    color: "#ff9500",
    border: "1px solid rgba(255, 149, 0, 0.3)"
  },
  sellerPreviewBox: { 
    background: "#222", 
    padding: "12px", 
    borderRadius: "8px", 
    marginBottom: "15px", 
    border: "1px solid #444" 
  },
  sellerPreviewHeader: { 
    margin: "0 0 5px 0", 
    fontSize: "12px", 
    color: "gray", 
    fontWeight: "bold" 
  },
  sellerPreviewText: { 
    margin: 0, 
    color: "white", 
    fontSize: "14px" 
  },
  buyBtn: {
    width: "100%",
    padding: "14px",
    borderRadius: "12px",
    border: "none",
    background: "linear-gradient(to right, #ff7a00, #ff9500)",
    color: "white",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
  }
};