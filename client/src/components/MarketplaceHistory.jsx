import { useEffect, useState } from "react";
import axios from "axios";

export default function MarketplaceHistory() {
  const [purchases, setPurchases] = useState([]);
  const [products, setProducts] = useState([]);
  const [tab, setTab] = useState("bought");

  const fetchData = async () => {
    try {
      const token = localStorage.getItem("token");
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const [purchaseRes, productRes] = await Promise.all([
        axios.get("http://localhost:5000/api/marketplace/my-purchases", config),
        axios.get("http://localhost:5000/api/marketplace/my-products", config)
      ]);
      setPurchases(purchaseRes.data);
      setProducts(productRes.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleDelete = async (id, isBought) => {
    if (!window.confirm("Are you sure you want to delete this record?")) return;
    
    try {
      const token = localStorage.getItem("token");
      const endpoint = isBought 
        ? `http://localhost:5000/api/marketplace/purchase/${id}`
        : `http://localhost:5000/api/marketplace/product/${id}`;

      await axios.delete(endpoint, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchData(); 
    } catch (err) {
      alert("Failed to delete record.");
    }
  };

  const RenderCard = ({ item, isBought }) => {
    const data = isBought ? item.productId : item;
    if (!data) return null; 

    return (
      <div style={styles.card}>
        {data.image ? (
          <img src={`http://localhost:5000${data.image}`} alt={data.title} style={styles.image} />
        ) : (
          <div style={styles.placeholderImage}>
            <span style={{ fontSize: "30px" }}>📷</span>
          </div>
        )}

        <div style={styles.cardBody}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <h4 style={styles.title}>{data.title}</h4>
            <h3 style={styles.price}>₹{data.price}</h3>
          </div>
          <p style={styles.description}>{data.description}</p>
          
          <div style={styles.badgeContainer}>
            <span style={styles.badgeCategory}>{data.category}</span>
            <span style={styles.badgeCondition}>{data.condition || "Good"}</span>
          </div>

          {/* 🛑 SELLER CONTACT INFO (Only visible on items you bought) */}
          {isBought && data.sellerId && (
            <div style={styles.sellerBox}>
              <p style={styles.sellerHeader}>SELLER CONTACT INFO</p>
              <p style={styles.sellerText}>
                👤 {data.sellerId.name || "Unknown"} | 🆔 {data.sellerId.rollNo || "N/A"}
              </p>
              <p style={styles.sellerPhone}>
                📞 {data.sellerId.phone || "Phone not provided"}
              </p>
            </div>
          )}

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "10px", borderTop: "1px solid #333", paddingTop: "10px" }}>
            {isBought ? (
              <span style={{ color: "#28a745", fontWeight: "bold", fontSize: "13px" }}>✅ Purchased</span>
            ) : (
              <span style={{ color: data.status === "sold" ? "gray" : "#ff9500", fontWeight: "bold", fontSize: "13px" }}>
                {data.status === "sold" ? "🏁 Sold" : "🏷️ Listed"}
              </span>
            )}
            
            <button style={styles.deleteBtn} onClick={() => handleDelete(item._id, isBought)}>
              🗑️ Delete
            </button>
          </div>
        </div>
      </div>
    );
  };

return (
    <div style={{ width: "100%", paddingBottom: "100px" }}> 
      <h3 style={{ marginBottom: "15px", color: "white" }}>Marketplace History</h3>

      <div style={styles.tabs}>
        <button style={tab === "bought" ? styles.activeTab : styles.inactiveTab} onClick={() => setTab("bought")}>
          Items Bought
        </button>
        <button style={tab === "sold" ? styles.activeTab : styles.inactiveTab} onClick={() => setTab("sold")}>
          Items Listed
        </button>
      </div>

      {tab === "bought" && purchases.length === 0 && (
        <p style={{ color: "gray", textAlign: "center", marginTop: "40px" }}>You haven't bought any items yet.</p>
      )}
      {tab === "bought" && purchases.map((p) => <RenderCard key={p._id} item={p} isBought={true} />)}

      {tab === "sold" && products.length === 0 && (
        <p style={{ color: "gray", textAlign: "center", marginTop: "40px" }}>You haven't listed any items for sale yet.</p>
      )}
      {tab === "sold" && products.map((p) => <RenderCard key={p._id} item={p} isBought={false} />)}
    </div>
  );
}

const styles = {
  tabs: { display: "flex", gap: "10px", marginBottom: "20px" },
  activeTab: { flex: 1, padding: "12px", borderRadius: "10px", border: "none", background: "linear-gradient(to right, #ff7a00, #ff9500)", color: "white", fontWeight: "bold", cursor: "pointer" },
  inactiveTab: { flex: 1, padding: "12px", borderRadius: "10px", border: "1px solid #444", background: "transparent", color: "#aaa", cursor: "pointer" },
  
  // 🛑 FIXED: Added overflow: "hidden" to prevent image corners from sticking out
  card: { background: "#1a1a1a", borderRadius: "15px", marginBottom: "15px", display: "flex", alignItems: "stretch", border: "1px solid #333", overflow: "hidden" },
  
  // 🛑 FIXED: Added fixed height and width to images so they are all completely uniform!
  image: { width: "130px", height: "160px", objectFit: "cover", borderRight: "1px solid #333" },
  placeholderImage: { width: "130px", height: "160px", background: "#222", display: "flex", justifyContent: "center", alignItems: "center", borderRight: "1px solid #333" },
  
  cardBody: { padding: "15px", flex: 1 },
  title: { margin: "0", fontSize: "18px", color: "white" },
  price: { margin: "0", color: "#ff9500", fontSize: "18px" },
  description: { margin: "8px 0", color: "#aaa", fontSize: "13px" },
  badgeContainer: { display: "flex", gap: "8px" },
  badgeCategory: { background: "#333", padding: "4px 8px", borderRadius: "6px", fontSize: "11px", color: "#fff" },
  badgeCondition: { background: "rgba(255, 149, 0, 0.1)", padding: "4px 8px", borderRadius: "6px", fontSize: "11px", color: "#ff9500" },
  deleteBtn: { background: "rgba(255, 0, 0, 0.1)", border: "1px solid rgba(255, 0, 0, 0.3)", color: "#ff4d4d", padding: "5px 10px", borderRadius: "6px", cursor: "pointer", fontSize: "12px", fontWeight: "bold" },
  
  sellerBox: { background: "#222", padding: "8px 10px", borderRadius: "8px", marginTop: "10px", border: "1px solid #444" },
  sellerHeader: { margin: "0 0 5px 0", fontSize: "11px", color: "gray", fontWeight: "bold" },
  sellerText: { margin: "0 0 4px 0", color: "white", fontSize: "13px" },
  sellerPhone: { margin: 0, color: "#28a745", fontSize: "13px", fontWeight: "bold" }
};