import { useState } from "react";
import { useNavigate } from "react-router-dom";
import CreateRideForm from "../components/CreateRideForm";
import BookRide from "../components/BookRide";
import SellItemForm from "../components/SellItemForm";
import BuyItems from "../components/BuyItems";

export default function Home() {
  const [active, setActive] = useState("ride");
  const [view, setView] = useState("createRide"); 
  const navigate = useNavigate();

  return (
    <div style={styles.container}>

      {/* HEADER */}
      <div style={styles.header}>
        <h1 style={{ margin: 0 }}>AITD</h1>
        <h1 style={{ margin: 0 }}>CONNECT</h1>
      </div>

      {/* MAIN CARD */}
      <div style={styles.card}>

        {/* TOP TOGGLE */}
        <div style={styles.row}>
          <button
            style={active === "ride" ? styles.activeBtn : styles.inactiveBtn}
            onClick={() => {
              setActive("ride");
              setView("createRide"); 
            }}
          >
            Ride Sharing
          </button>

          <button
            style={active === "market" ? styles.activeBtn : styles.inactiveBtn}
            onClick={() => {
              setActive("market");
              setView("buy"); 
            }}
          >
            Marketplace
          </button>
        </div>

        {/* ACTION BUTTONS (Stacked vertically) */}
        {active === "ride" && (
          <>
            <button 
              style={view === "createRide" ? styles.activeSubBtn : styles.inactiveSubBtn} 
              onClick={() => setView("createRide")}
            >
              Request Ride
            </button>

            <button 
              style={view === "bookRide" ? styles.activeSubBtn : styles.inactiveSubBtn} 
              onClick={() => setView("bookRide")}
            >
              Accept Rides
            </button>
          </>
        )}

        {active === "market" && (
          <>
            <button 
              style={view === "buy" ? styles.activeSubBtn : styles.inactiveSubBtn} 
              onClick={() => setView("buy")}
            >
              Buy Item
            </button>

            <button 
              style={view === "sell" ? styles.activeSubBtn : styles.inactiveSubBtn} 
              onClick={() => setView("sell")}
            >
              Sell Item
            </button>
          </>
        )}
      </div>

      {/* CONTENT BOX */}
      <div style={styles.contentBox}>
        {view === "createRide" && <CreateRideForm />}
        {view === "bookRide" && <BookRide />}
        {view === "buy" && <BuyItems />}
        {view === "sell" && <SellItemForm />}
      </div>

      {/* BOTTOM NAV BAR (Sleek Dark UI) */}
      <div style={styles.navbar}>
        {/* Home is Active here */}
        <button style={styles.activeNavBtn} onClick={() => navigate("/home")}>🏠</button>
        <button style={styles.inactiveNavBtn} onClick={() => navigate("/ride")}>👥</button>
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
    background: "linear-gradient(to right, #444, #222)",
    padding: "20px",
    borderRadius: "20px"
  },

  card: {
    background: "linear-gradient(to right, #444, #222)",
    padding: "15px",
    borderRadius: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "15px"
  },

  row: {
    display: "flex",
    gap: "10px"
  },

  activeBtn: {
    flex: 1,
    padding: "12px",
    borderRadius: "15px",
    border: "none",
    background: "linear-gradient(to right, #ff7a00, #ff9500)",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer"
  },

  inactiveBtn: {
    flex: 1,
    padding: "12px",
    borderRadius: "15px",
    border: "none",
    background: "#6b4a2b", // A muted brown/orange for inactive top tabs
    color: "white",
    cursor: "pointer"
  },

  activeSubBtn: {
    width: "100%",
    padding: "14px",
    borderRadius: "15px",
    border: "none",
    background: "linear-gradient(to right, #ff7a00, #ff9500)",
    color: "white",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer"
  },

  inactiveSubBtn: {
    width: "100%",
    padding: "14px",
    borderRadius: "15px",
    border: "none",
    background: "#4a3b2c",
    color: "#ccc",
    fontSize: "16px",
    cursor: "pointer"
  },

  contentBox: {
    flex: 1,
    background: "linear-gradient(to right, #555, #222)",
    borderRadius: "20px",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    opacity: 0.9,
    padding: "15px",
    overflow: "hidden",
    overflowY: "auto"
  },

  // NEW NAVBAR STYLES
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