import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Signup() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    userId: "",    
    phone: "",     
    rollNo: "",
    dept: "COMP" 
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignup = async () => {
    try {
      await axios.post("http://localhost:5000/api/auth/register", form);
      alert("Signup successful! Please login.");
      navigate("/"); 
    } catch (err) {
      alert(err.response?.data?.msg || "Signup failed");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={{ textAlign: "center", color: "white", marginBottom: "20px" }}>Sign Up</h2>
        
        <input name="name" placeholder="Full Name" onChange={handleChange} style={styles.input} />
        <input name="userId" placeholder="Choose a User ID (e.g., Sanjeet_53)" onChange={handleChange} style={styles.input} />
        <input name="email" placeholder="College Email" onChange={handleChange} style={styles.input} />
        <input name="phone" placeholder="Phone Number" onChange={handleChange} style={styles.input} />
        <input name="rollNo" placeholder="Roll Number (e.g., 24C053)" onChange={handleChange} style={styles.input} />
        
        <select name="dept" value={form.dept} onChange={handleChange} style={styles.input}>
          <option value="COMP">Computer Engineering (COMP)</option>
          <option value="ECOMP">Electronics & Computer Science (ECOMP)</option>
          <option value="MECH">Mechanical Engineering (MECH)</option>
        </select>
        
        <div style={{ position: "relative", width: "100%", marginBottom: "15px" }}>
          <input 
            name="password" 
            type={showPassword ? "text" : "password"} 
            placeholder="Password" 
            onChange={handleChange} 
            style={{ ...styles.input, marginBottom: 0 }} 
          />
          <span 
            onClick={() => setShowPassword(!showPassword)}
            style={styles.eyeIcon}
          >
             {/* 🛑 NEW: Professional SVG Icons */}
             {showPassword ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                <line x1="1" y1="1" x2="23" y2="23"></line>
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                <circle cx="12" cy="12" r="3"></circle>
              </svg>
            )}
          </span>
        </div>
        
        <button onClick={handleSignup} style={styles.btn}>Register</button>
        
        <p style={{ textAlign: "center", color: "gray", marginTop: "15px", fontSize: "14px" }}>
          Already have an account? <span style={{ color: "#ff9500", cursor: "pointer", fontWeight: "bold" }} onClick={() => navigate("/")}>Login</span>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: { minHeight: "100vh", background: "black", display: "flex", justifyContent: "center", alignItems: "center", padding: "20px" },
  card: { background: "#1a1a1a", padding: "30px", borderRadius: "20px", width: "100%", maxWidth: "400px", border: "1px solid #333", boxShadow: "0px 10px 30px rgba(0,0,0,0.5)" },
  input: { width: "100%", padding: "14px", marginBottom: "15px", borderRadius: "10px", border: "1px solid #444", background: "#222", color: "white", fontSize: "16px", boxSizing: "border-box", outline: "none", paddingRight: "45px" },
  eyeIcon: { position: "absolute", right: "15px", top: "50%", transform: "translateY(-50%)", cursor: "pointer", color: "#888", display: "flex", alignItems: "center" },
  btn: { width: "100%", padding: "14px", borderRadius: "10px", border: "none", background: "linear-gradient(to right, #ff7a00, #ff9500)", color: "white", fontSize: "16px", fontWeight: "bold", cursor: "pointer", marginTop: "10px" }
};