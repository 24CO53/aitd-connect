import { useNavigate } from "react-router-dom";
import MarketplaceHistory from "../components/MarketplaceHistory";

export default function Marketplace() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      
      {/* HEADER WITH BACK BUTTON */}
      <div style={styles.header}>
        <button style={styles.backBtn} onClick={() => navigate("/home")}>
          &larr; Back to Home
        </button>
      </div>

      {/* MAIN CONTENT */}
      <div style={styles.contentBox}>
        <MarketplaceHistory />
      </div>

      {/* FLOATING PILL NAVBAR */}
      <div style={styles.navbar}>
        <button style={styles.inactiveNavBtn} onClick={() => navigate("/home")}>🏠</button>
        <button style={styles.inactiveNavBtn} onClick={() => navigate("/ride")}>👥</button>
        {/* Marketplace is Active */}
        <button style={styles.activeNavBtn} onClick={() => navigate("/marketplace")}>🛒</button>
        <button style={styles.inactiveNavBtn} onClick={() => navigate("/profile")}>👤</button>
      </div>

    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "black",
    color: "white",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    position: "relative" // Allows absolute positioning of the navbar
  },
  header: {
    display: "flex",
    alignItems: "center",
    paddingBottom: "10px",
    borderBottom: "1px solid #333",
    marginBottom: "15px"
  },
  backBtn: {
    background: "none",
    border: "none",
    color: "#ff9500",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
    padding: 0
  },
  contentBox: {
    flex: 1,
  },
  // FIXED RESPONSIVE NAVBAR
  navbar: {
    position: "fixed",
    bottom: "20px",
    left: "5%",
    width: "90%", // Makes it responsive on mobile screens
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "#4b4b4b", 
    padding: "10px 20px",
    borderRadius: "30px", 
    boxSizing: "border-box",
    zIndex: 1000,
    boxShadow: "0px 10px 30px rgba(0,0,0,0.5)"
  },
  activeNavBtn: {
    background: "#ff8c00", 
    border: "none",
    color: "#4b4b4b", 
    fontSize: "22px",
    padding: "10px 20px",
    borderRadius: "15px", 
    cursor: "pointer",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    transition: "0.3s"
  },
  inactiveNavBtn: {
    background: "transparent",
    border: "none",
    color: "#ff8c00", 
    fontSize: "22px",
    padding: "10px 20px",
    cursor: "pointer",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    transition: "0.3s"
  }
};