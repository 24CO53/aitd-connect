import { useEffect, useState } from "react";
import axios from "axios";
import MiniMap from "./MiniMap"; // 🛑 NEW: Import the MiniMap

export default function BookRide() {
  const [rides, setRides] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPendingRides = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/rides/pending");
      setRides(res.data);
      setLoading(false);
    } catch (err) {
      console.log(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPendingRides();
  }, []);

  const handleAccept = async (rideId) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        alert("Authentication error. Please log in again.");
        return;
      }

      const res = await axios.post(
        `http://localhost:5000/api/rides/accept/${rideId}`,
        {}, 
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert(res.data.msg || "Ride accepted! Ask the rider for the OTP when you drop them off.");
      fetchPendingRides(); 

    } catch (err) {
      console.log("Accept Ride Error:", err);
      alert(err.response?.data?.msg || "Failed to accept the ride.");
    }
  };

  if (loading) {
    return <p style={{ color: "gray", textAlign: "center" }}>Loading available rides...</p>;
  }

  return (
    <div style={{ width: "100%" }}>
      <h3 style={{ color: "white", marginBottom: "15px" }}>Available Rides to Accept</h3>
      
      {rides.length === 0 ? (
        <p style={{ color: "gray", textAlign: "center", marginTop: "30px" }}>
          No pending rides available right now.
        </p>
      ) : (
        rides.map((ride) => (
          <div key={ride._id} style={styles.card}>
            <div style={styles.cardHeader}>
              <h4 style={styles.routeText}>📍 {ride.from} &rarr; {ride.to}</h4>
            </div>
            
            {/* 🛑 UPGRADED: Added Roll No */}
            <p style={styles.detailText}>
              👤 Rider: <b>{ride.riderId?.name || "Unknown"}</b> | 🆔 Roll No: <b>{ride.riderId?.rollNo || "N/A"}</b>
            </p>
            <p style={styles.detailText}>🕒 {ride.date} | {ride.time}</p>
            
            {/* 🛑 UPGRADED: Pickup location + MiniMap */}
            {ride.pickupLocation?.name && (
              <div style={{ width: "100%", marginTop: "10px" }}>
                <p style={styles.detailText}>🚏 Pickup: <b>{ride.pickupLocation.name}</b></p>
                <MiniMap 
                  lat={ride.pickupLocation.lat} 
                  lon={ride.pickupLocation.lon} 
                  name={ride.pickupLocation.name} 
                />
              </div>
            )}

            <button style={styles.acceptBtn} onClick={() => handleAccept(ride._id)}>
              Accept Ride
            </button>
          </div>
        ))
      )}
    </div>
  );
}

// 🎨 Sleek Dark UI Styles
const styles = {
  card: {
    background: "#1a1a1a",
    padding: "20px",
    borderRadius: "15px",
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
    width: "100%",
    paddingBottom: "10px",
    borderBottom: "1px solid #333"
  },
  routeText: { margin: "0", fontSize: "18px", color: "white" },
  detailText: { margin: "5px 0", color: "#ccc", fontSize: "14px" },
  acceptBtn: {
    width: "100%", padding: "14px", marginTop: "15px", borderRadius: "10px", border: "none",
    background: "linear-gradient(to right, #28a745, #218838)", color: "white", fontSize: "16px",
    fontWeight: "bold", cursor: "pointer", boxShadow: "0px 4px 10px rgba(40, 167, 69, 0.3)"
  }
};