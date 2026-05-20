import { useNavigate } from "react-router-dom";
import RideHistory from "../components/RideHistory";

export default function Ride() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      
      {/* HEADER WITH BACK BUTTON */}
      <div style={styles.header}>
        <button style={styles.backBtn} onClick={() => navigate("/home")}>
          &larr; Back to Home
        </button>
      </div>

      {/* MAIN CONTENT (SCROLLABLE) */}
      <div style={styles.contentBox}>
        <RideHistory />
      </div>

      {/* BOTTOM NAV BAR */}
      <div style={styles.navbar}>
        <button style={styles.inactiveNavBtn} onClick={() => navigate("/home")}>🏠</button>
        {/* Ride is Active */}
        <button style={styles.activeNavBtn} onClick={() => navigate("/ride")}>👥</button>
        <button style={styles.inactiveNavBtn} onClick={() => navigate("/marketplace")}>🛒</button>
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
    gap: "20px"
  },
  header: {
    display: "flex",
    alignItems: "center",
    paddingBottom: "10px",
    borderBottom: "1px solid #333"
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
    overflowY: "auto",
    paddingBottom: "20px"
  },
navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "#4b4b4b", // Matches the dark grey from your image
    padding: "10px 20px",
    borderRadius: "30px", // Heavy pill shape
    // Optional: If you want it to float at the bottom of the screen like an app:
    // position: "fixed", bottom: "20px", left: "20px", right: "20px", zIndex: 1000
  },
  activeNavBtn: {
    background: "#ff8c00", // The orange "squircle"
    border: "none",
    color: "#4b4b4b", // The icon color becomes dark grey to pop against the orange
    fontSize: "22px",
    padding: "10px 20px",
    borderRadius: "15px", // Squircle shape
    cursor: "pointer",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },
  inactiveNavBtn: {
    background: "transparent",
    border: "none",
    color: "#ff8c00", // Orange icon, no background
    fontSize: "22px",
    padding: "10px 20px",
    cursor: "pointer",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  }
};