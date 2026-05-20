import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Profile() {
  const navigate = useNavigate();
  const [userData, setUserData] = useState(null); 
  const [error, setError] = useState(""); 
  const [uploading, setUploading] = useState(false); // 🛑 NEW: Tracks if image is saving

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) throw new Error("No token found.");

        const res = await axios.get("http://localhost:5000/api/auth/me", {
          headers: { Authorization: `Bearer ${token}` }
        });
        setUserData(res.data);
      } catch (err) {
        setError(err.response?.data?.msg || err.message || "Failed to load profile.");
        if (err.response?.status === 401) handleLogout();
      }
    };
    fetchProfile();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  // 📸 🛑 NEW: Handle Image Selection and Auto-Upload
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);

    try {
      setUploading(true);
      const token = localStorage.getItem("token");
      
      const res = await axios.put("http://localhost:5000/api/auth/profile-pic", formData, {
        headers: { Authorization: `Bearer ${token}` }
      });

      // Update the state so the image appears instantly without refreshing!
      setUserData(res.data);
      setUploading(false);
    } catch (err) {
      console.log(err);
      alert("Failed to upload profile picture.");
      setUploading(false);
    }
  };

  const DataField = ({ label, value }) => (
    <div style={styles.fieldContainer}>
      <span style={styles.fieldLabel}>{label}</span>
      <div style={styles.fieldValueBox}>
        <span style={styles.fieldValueText}>{value || "Not Provided"}</span>
      </div>
    </div>
  );

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <button style={styles.backBtn} onClick={() => navigate("/home")}>
          &larr; Back to Home
        </button>
      </div>

      <div style={styles.contentBox}>
        <h2 style={{ textAlign: "center", color: "white", marginBottom: "30px" }}>PROFILE</h2>

        <div style={styles.centeredContent}>
          
          {/* 📸 IMAGE UPLOAD SECTION */}
          <div style={styles.profileImageContainer}>
            {/* The label makes the whole circle clickable, triggering the hidden input */}
            <label htmlFor="profilePicInput" style={styles.imageLabel}>
              {uploading ? (
                <span style={{ color: "white" }}>⏳</span>
              ) : userData?.profilePic ? (
                <img 
                  src={`http://localhost:5000${userData.profilePic}`} 
                  alt="Profile" 
                  style={styles.realImage} 
                />
              ) : (
                <div style={styles.profileImagePlaceholder}>
                  <span style={{ fontSize: "50px", color: "white" }}>👤</span>
                </div>
              )}
              
              {/* Little edit badge */}
              <div style={styles.editBadge}>✏️</div>
            </label>
            
            <input 
              type="file" 
              id="profilePicInput" 
              accept="image/*" 
              style={{ display: "none" }} // Hidden from view
              onChange={handleImageUpload}
            />
          </div>

          <div style={{ width: "100%", marginTop: "20px" }}>
            {error ? (
              <div style={{ background: "#ff4d4d20", border: "1px solid #ff4d4d", padding: "15px", borderRadius: "10px", textAlign: "center", color: "#ff4d4d" }}>
                <p><b>Error Loading Data:</b></p>
                <p>{error}</p>
              </div>
            ) : !userData ? (
              <p style={{ color: "gray", textAlign: "center" }}>Loading profile data...</p>
            ) : (
              <>
                <DataField label="Name" value={userData.name} />
                <DataField label="User ID" value={userData.userId} />
                <DataField label="Email" value={userData.email} />
                <DataField label="Phone Number" value={userData.phone} />
                <DataField label="Roll No" value={userData.rollNo} />
                {/* 🛑 NEW: Show the department on the profile */}
                <DataField label="Department" value={userData.dept} />
              </>
            )}
          </div>

          <button style={styles.logoutBtn} onClick={handleLogout}>LOGOUT</button>
        </div>
      </div>

      <div style={styles.navbar}>
        <button style={styles.inactiveNavBtn} onClick={() => navigate("/home")}>🏠</button>
        <button style={styles.inactiveNavBtn} onClick={() => navigate("/ride")}>👥</button>
        <button style={styles.inactiveNavBtn} onClick={() => navigate("/marketplace")}>🛒</button>
        <button style={styles.activeNavBtn} onClick={() => navigate("/profile")}>👤</button>
      </div>
    </div>
  );
}

const styles = {
  container: { minHeight: "100vh", background: "black", color: "white", padding: "20px", display: "flex", flexDirection: "column", position: "relative" },
  header: { display: "flex", alignItems: "center", paddingBottom: "10px", borderBottom: "1px solid #333", marginBottom: "20px" },
  backBtn: { background: "none", border: "none", color: "#ff9500", fontSize: "16px", fontWeight: "bold", cursor: "pointer", padding: 0 },
  contentBox: { flex: 1, paddingBottom: "100px" },
  centeredContent: { display: "flex", flexDirection: "column", alignItems: "center", width: "100%", maxWidth: "400px", margin: "0 auto" },
  
  // 📸 Updated Image Styles
  profileImageContainer: { position: "relative", width: "130px", height: "130px", borderRadius: "65px", background: "#333", border: "3px solid #ff9500", marginBottom: "20px" },
  imageLabel: { width: "100%", height: "100%", display: "flex", justifyContent: "center", alignItems: "center", cursor: "pointer", borderRadius: "65px", overflow: "hidden" },
  realImage: { width: "100%", height: "100%", objectFit: "cover", borderRadius: "65px" },
  profileImagePlaceholder: { width: "110px", height: "110px", borderRadius: "55px", background: "#222", display: "flex", justifyContent: "center", alignItems: "center" },
  editBadge: { position: "absolute", bottom: "0px", right: "5px", background: "#ff9500", padding: "6px", borderRadius: "50%", fontSize: "12px", border: "2px solid black" },

  fieldContainer: { width: "100%", marginBottom: "15px", display: "flex", flexDirection: "column", alignItems: "flex-start" },
  fieldLabel: { fontSize: "12px", color: "gray", marginBottom: "5px", fontWeight: "bold" },
  fieldValueBox: { width: "100%", background: "#f0f0f0", padding: "15px", borderRadius: "10px", boxSizing: "border-box", border: "1px solid #ccc", boxShadow: "inset 0px 2px 5px rgba(0,0,0,0.1)" },
  fieldValueText: { fontSize: "16px", color: "black", fontWeight: "bold" },
  logoutBtn: { width: "100%", padding: "14px", borderRadius: "15px", border: "none", background: "#e74c3c", color: "white", fontSize: "16px", fontWeight: "bold", cursor: "pointer", marginTop: "30px" },
  navbar: { position: "fixed", bottom: "20px", left: "5%", width: "90%", display: "flex", justifyContent: "space-between", alignItems: "center", background: "#4b4b4b", padding: "10px 20px", borderRadius: "30px", boxSizing: "border-box", zIndex: 1000, boxShadow: "0px 10px 30px rgba(0,0,0,0.5)" },
  activeNavBtn: { background: "#ff8c00", border: "none", color: "#4b4b4b", fontSize: "22px", padding: "10px 20px", borderRadius: "15px", cursor: "pointer", display: "flex", justifyContent: "center", alignItems: "center", transition: "0.3s" },
  inactiveNavBtn: { background: "transparent", border: "none", color: "#ff8c00", fontSize: "22px", padding: "10px 20px", cursor: "pointer", display: "flex", justifyContent: "center", alignItems: "center", transition: "0.3s" }
};