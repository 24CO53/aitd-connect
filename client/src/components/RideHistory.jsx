import { useEffect, useState } from "react";
import axios from "axios";
import MiniMap from "./MiniMap"; // 🛑 NEW: Import the MiniMap component

export default function RideHistory() {
  const [requests, setRequests] = useState([]);
  const [drives, setDrives] = useState([]);
  const [tab, setTab] = useState("requests"); 
  const [otpInputs, setOtpInputs] = useState({});

  const fetchHistory = async () => {
    try {
      const token = localStorage.getItem("token");
      const config = { headers: { Authorization: `Bearer ${token}` } };

      const [reqRes, driveRes] = await Promise.all([
        axios.get("http://localhost:5000/api/rides/my-requests", config),
        axios.get("http://localhost:5000/api/rides/my-drives", config)
      ]);

      setRequests(reqRes.data);
      setDrives(driveRes.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const handleOtpChange = (rideId, val) => {
    setOtpInputs({ ...otpInputs, [rideId]: val });
  };

  const handleVerify = async (rideId) => {
    if (!otpInputs[rideId]) {
      alert("Please enter the 4-digit OTP provided by the rider.");
      return;
    }
    try {
      const token = localStorage.getItem("token");
      await axios.post(
        "http://localhost:5000/api/rides/verify-otp",
        { rideId, otp: otpInputs[rideId] },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Ride completed successfully!");
      setOtpInputs({ ...otpInputs, [rideId]: "" }); 
      fetchHistory(); 
    } catch (err) {
      alert(err.response?.data?.msg || "Invalid OTP. Try again.");
    }
  };

  const handleDelete = async (rideId) => {
    if (!window.confirm("Are you sure you want to delete this ride record?")) return;
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://localhost:5000/api/rides/${rideId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchHistory(); 
    } catch (err) {
      alert("Failed to delete ride.");
    }
  };

  return (
    <div style={{ width: "100%" }}>
      <h3 style={{ marginBottom: "15px", color: "white" }}>Ride History</h3>

      {/* TABS */}
      <div style={styles.tabs}>
        <button 
          style={tab === "requests" ? styles.activeTab : styles.inactiveTab}
          onClick={() => setTab("requests")}
        >
          My Requests
        </button>
        <button 
          style={tab === "drives" ? styles.activeTab : styles.inactiveTab}
          onClick={() => setTab("drives")}
        >
          My Drives
        </button>
      </div>

      {/* 🟢 TAB 1: MY REQUESTS (As a Rider) */}
      {tab === "requests" && (
        <>
          {requests.length === 0 && <p style={{ color: "#aaa", textAlign: "center", marginTop: "30px" }}>You haven't requested any rides.</p>}
          
          {requests.map((r) => (
            <div key={r._id} style={styles.card}>
              <div style={styles.cardHeader}>
                <h4 style={styles.routeText}>📍 {r.from} &rarr; {r.to}</h4>
              </div>
              <p style={styles.detailText}>🕒 {r.date} | {r.time}</p>
              
              {/* 🛑 NEW: MiniMap for the Requested Ride */}
              {r.pickupLocation?.name && (
                <div style={{ width: "100%", marginTop: "10px", marginBottom: "10px" }}>
                  <p style={styles.detailText}>🚏 Bus Stop: <b>{r.pickupLocation.name}</b></p>
                  <MiniMap lat={r.pickupLocation.lat} lon={r.pickupLocation.lon} name={r.pickupLocation.name} />
                </div>
              )}
              
              <div style={styles.statusBox}>
                {r.status === "pending" && (
                  <span style={{ color: "#ff9500", fontWeight: "bold" }}>⏳ Waiting for a driver...</span>
                )}
                
                {r.status === "accepted" && (
                  <div style={{ width: "100%" }}>
                    <div style={{ background: "#222", padding: "10px", borderRadius: "8px", border: "1px solid #444", marginBottom: "15px" }}>
                      <span style={{ color: "#28a745", fontWeight: "bold", display: "block", marginBottom: "5px" }}>
                        ✅ Accepted by {r.driverId?.name}
                      </span>
                      {/* 🛑 NEW: Show Driver Phone Number */}
                      <p style={{ margin: 0, color: "white", fontSize: "14px" }}>
                        📞 Phone: <b>{r.driverId?.phone || "N/A"}</b> | 🆔 Roll No: <b>{r.driverId?.rollNo || "N/A"}</b>
                      </p>
                    </div>

                    <div style={styles.otpBox}>
                      <p style={{ margin: "0 0 5px 0", fontSize: "12px", color: "#ccc" }}>Give this OTP to driver:</p>
                      <h2 style={{ margin: 0, letterSpacing: "8px", color: "white" }}>{r.otp}</h2>
                    </div>
                  </div>
                )}

                {r.status === "completed" && (
                  <span style={{ color: "gray", fontWeight: "bold" }}>🏁 Ride Completed</span>
                )}
              </div>

              <button style={styles.deleteBtn} onClick={() => handleDelete(r._id)}>
                🗑️ Delete Record
              </button>
            </div>
          ))}
        </>
      )}

      {/* 🔵 TAB 2: MY DRIVES (As a Driver) */}
      {tab === "drives" && (
        <>
          {drives.length === 0 && <p style={{ color: "#aaa", textAlign: "center", marginTop: "30px" }}>You haven't accepted any rides.</p>}

          {drives.map((r) => (
            <div key={r._id} style={styles.card}>
              <div style={styles.cardHeader}>
                <h4 style={styles.routeText}>📍 {r.from} &rarr; {r.to}</h4>
              </div>
              
              {/* 🛑 NEW: Added Rider Roll No */}
              <p style={styles.detailText}>
                👤 Rider: <b>{r.riderId?.name}</b> | 🆔 Roll No: <b>{r.riderId?.rollNo || "N/A"}</b>
              </p>
              
              {/* 🛑 NEW: Show Rider Phone Number if accepted so driver can call them */}
              {r.status === "accepted" && r.riderId?.phone && (
                <p style={{ margin: "5px 0", color: "#28a745", fontSize: "14px", fontWeight: "bold" }}>
                  📞 Phone: {r.riderId.phone}
                </p>
              )}

              <p style={styles.detailText}>🕒 {r.date} | {r.time}</p>

              {/* 🛑 NEW: Driver sees map of where to pick rider up! */}
              {r.pickupLocation?.name && (
                <div style={{ width: "100%", marginTop: "10px", marginBottom: "10px" }}>
                  <p style={styles.detailText}>🚏 Pickup Location: <b>{r.pickupLocation.name}</b></p>
                  <MiniMap lat={r.pickupLocation.lat} lon={r.pickupLocation.lon} name={r.pickupLocation.name} />
                </div>
              )}

              <div style={styles.statusBox}>
                {r.status === "accepted" && (
                  <div style={{ width: "100%", boxSizing: "border-box" }}>
                    <p style={{ margin: "0 0 8px 0", fontSize: "12px", color: "#ccc" }}>
                      Enter Rider's OTP to finish trip:
                    </p>
                    <div style={{ display: "flex", gap: "10px", width: "100%", boxSizing: "border-box" }}>
                      <input 
                        type="text" 
                        maxLength="4"
                        placeholder="0000"
                        value={otpInputs[r._id] || ""}
                        onChange={(e) => handleOtpChange(r._id, e.target.value)}
                        style={styles.otpInput}
                      />
                      <button style={styles.verifyBtn} onClick={() => handleVerify(r._id)}>
                        Verify
                      </button>
                    </div>
                  </div>
                )}

                {r.status === "completed" && (
                  <span style={{ color: "gray", fontWeight: "bold" }}>🏁 Ride Completed</span>
                )}
              </div>

              <button style={styles.deleteBtn} onClick={() => handleDelete(r._id)}>
                🗑️ Delete Record
              </button>
            </div>
          ))}
        </>
      )}
    </div>
  );
}

// 🎨 Sleek Dark UI Styles (Fixed Overflow)
const styles = {
  tabs: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px"
  },
  activeTab: {
    flex: 1,
    padding: "12px",
    borderRadius: "10px",
    border: "none",
    background: "linear-gradient(to right, #ff7a00, #ff9500)", 
    color: "white",
    fontWeight: "bold",
    cursor: "pointer"
  },
  inactiveTab: {
    flex: 1,
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid #444",
    background: "transparent",
    color: "#aaa",
    cursor: "pointer"
  },
  card: {
    background: "#1a1a1a",
    borderRadius: "15px",
    padding: "20px",
    marginBottom: "15px",
    border: "1px solid #333",
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    boxSizing: "border-box", 
    width: "100%"
  },
  cardHeader: {
    marginBottom: "10px",
    width: "100%"
  },
  routeText: {
    margin: "0",
    fontSize: "18px",
    color: "white"
  },
  detailText: {
    margin: "5px 0",
    color: "#aaa",
    fontSize: "14px"
  },
  statusBox: {
    width: "100%",
    marginTop: "15px",
    paddingTop: "15px",
    borderTop: "1px solid #333",
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    fontSize: "14px",
    boxSizing: "border-box"
  },
  otpBox: {
    background: "#222",
    padding: "12px",
    borderRadius: "10px",
    textAlign: "center",
    border: "1px solid #444",
    width: "100%",
    boxSizing: "border-box"
  },
  otpInput: {
    flex: 1,
    minWidth: 0,
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #444",
    background: "#222",
    color: "white",
    textAlign: "center",
    fontSize: "18px",
    letterSpacing: "4px",
    fontWeight: "bold",
    boxSizing: "border-box"
  },
  verifyBtn: {
    flexShrink: 0,
    padding: "10px 20px",
    borderRadius: "8px",
    border: "none",
    background: "#28a745",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
    boxSizing: "border-box"
  },
  deleteBtn: {
    marginTop: "15px",
    width: "100%",
    background: "rgba(255, 0, 0, 0.1)",
    border: "1px solid rgba(255, 0, 0, 0.3)",
    color: "#ff4d4d",
    padding: "10px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "bold",
    textAlign: "center",
    boxSizing: "border-box"
  }
};