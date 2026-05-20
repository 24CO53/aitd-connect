import { useState } from "react";
import axios from "axios";
import MapPicker from "./MapPicker";

export default function CreateRideForm() {
  const [form, setForm] = useState({
    from: "",
    to: "",
    date: "",
    time: "",
  });
  const [pickupLocation, setPickupLocation] = useState(null);

  // 🛑 UPGRADED: Forces 'from' and 'to' to be uppercase instantly
  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // Check if the field being typed in is 'from' or 'to'
    const updatedValue = (name === "from" || name === "to") ? value.toUpperCase() : value;
    
    setForm({ ...form, [name]: updatedValue });
  };

  const handleSubmit = async () => {
    if (!form.from || !form.to || !form.date || !form.time) {
      alert("Please fill in all details");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      await axios.post(
        "http://localhost:5000/api/rides/request",
        { ...form, pickupLocation },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Ride Requested Successfully!");
      setForm({ from: "", to: "", date: "", time: "" });
    } catch (err) {
      alert("Failed to request ride");
    }
  };

  return (
    <div style={styles.card}>
      <h3 style={styles.heading}>Request a Ride</h3>

      {/* Styled Inputs */}
      <input name="from" placeholder="FROM (e.g., MAPUSA)" value={form.from} onChange={handleChange} style={styles.input} />
      <input name="to" placeholder="TO (e.g., AITD)" value={form.to} onChange={handleChange} style={styles.input} />
      
      <div style={styles.row}>
        <input name="date" type="date" value={form.date} onChange={handleChange} style={{...styles.input, colorScheme: "dark"}} />
        <input name="time" type="time" value={form.time} onChange={handleChange} style={{...styles.input, colorScheme: "dark"}} />
      </div>

      <h4 style={styles.subHeading}>Select Pickup Bus Stop</h4>
      
      {/* Restored Map Picker Component */}
      <MapPicker onLocationSelect={(loc) => setPickupLocation(loc)} />

      <button onClick={handleSubmit} style={styles.submitBtn}>
        Request Ride
      </button>
    </div>
  );
}

// 🎨 Sleek Dark UI Styles
const styles = {
  card: {
    background: "#1a1a1a",
    padding: "20px",
    borderRadius: "20px",
    width: "100%",
    border: "1px solid #333",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    boxSizing: "border-box"
  },
  heading: {
    color: "white",
    margin: "0 0 5px 0",
    fontSize: "20px"
  },
  subHeading: {
    color: "white",
    margin: "10px 0 0 0",
    fontSize: "16px"
  },
  input: {
    width: "100%",
    padding: "14px",
    borderRadius: "12px",
    border: "1px solid #444",
    background: "#222",
    color: "white",
    fontSize: "16px",
    boxSizing: "border-box",
    fontFamily: "inherit",
    outline: "none"
  },
  row: {
    display: "flex",
    gap: "10px",
    width: "100%"
  },
  submitBtn: {
    width: "100%",
    padding: "16px",
    borderRadius: "15px",
    border: "none",
    background: "linear-gradient(to right, #ff7a00, #ff9500)",
    color: "white",
    fontSize: "18px",
    fontWeight: "bold",
    cursor: "pointer",
    marginTop: "10px"
  }
};