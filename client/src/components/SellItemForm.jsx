import { useState } from "react";
import axios from "axios";

export default function SellItemForm() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
    condition: "Good",
    category: "Electronics"
  });

  const [customCategory, setCustomCategory] = useState(""); 
  const [image, setImage] = useState(null); // 🛑 NEW: State to hold the selected image file

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // 🛑 NEW: Handle file selection
  const handleImageChange = (e) => {
    setImage(e.target.files[0]); // Gets the first file the user selects
  };

  const handleSubmit = async () => {
    const finalCategory = form.category === "Other" ? customCategory : form.category;

    if (!form.title || !form.price || !finalCategory || !form.condition) {
      alert("Please fill in the Product Name, Price, Category, and Condition.");
      return;
    }

    if (form.category === "Other" && !customCategory.trim()) {
      alert("Please specify what the 'Other' category is.");
      return;
    }

    try {
      const token = localStorage.getItem("token");

      // 🛑 NEW: Create a FormData object to handle the text + the image file
      const formData = new FormData();
      formData.append("title", form.title);
      formData.append("description", form.description);
      formData.append("price", form.price);
      formData.append("condition", form.condition);
      formData.append("category", finalCategory);
      
      // Only append the image if the user actually uploaded one
      if (image) {
        formData.append("image", image);
      }

      await axios.post(
        "http://localhost:5000/api/marketplace/sell",
        formData, // 🛑 CHANGED: Sending formData instead of the plain JSON object
        {
          headers: {
            Authorization: `Bearer ${token}`,
            // Axios automatically sets "multipart/form-data" when you pass a FormData object!
          }
        }
      );

      alert("Item listed successfully!");

      // Reset form
      setForm({
        title: "",
        description: "",
        price: "",
        condition: "Good",
        category: "Electronics"
      });
      setCustomCategory("");
      setImage(null); // Clear the image state

      // Clear the file input visually
      document.getElementById("imageInput").value = "";

    } catch (err) {
      console.log(err);
      alert("Error listing item");
    }
  };

  return (
    <div style={{ width: "100%" }}>
      <h3 style={{ marginBottom: "15px" }}>Sell an Item</h3>

      <input
        name="title"
        placeholder="Product Name *"
        value={form.title}
        onChange={handleChange}
        style={styles.input}
      />

      <textarea
        name="description"
        placeholder="Description (Optional)"
        value={form.description}
        onChange={handleChange}
        style={{ ...styles.input, height: "60px", resize: "vertical" }}
      />

      <input
        name="price"
        type="number"
        placeholder="Price (₹) *"
        value={form.price}
        onChange={handleChange}
        style={styles.input}
      />

      <select 
        name="condition" 
        value={form.condition} 
        onChange={handleChange} 
        style={styles.input}
      >
        <option value="Good">Condition: Good</option>
        <option value="Normal">Condition: Normal</option>
        <option value="Bad">Condition: Bad</option>
      </select>

      <select 
        name="category" 
        value={form.category} 
        onChange={handleChange} 
        style={styles.input}
      >
        <option value="Electronics">Electronics</option>
        <option value="Stationery">Stationery</option>
        <option value="Books">Books</option>
        <option value="Instruments">Instruments</option>
        <option value="Other">Other...</option>
      </select>

      {form.category === "Other" && (
        <input
          placeholder="Please specify the category *"
          value={customCategory}
          onChange={(e) => setCustomCategory(e.target.value)}
          style={styles.input}
        />
      )}

      {/* 🛑 NEW: Image Upload Field */}
      <div style={styles.uploadBox}>
        <label style={{ fontSize: "14px", color: "#ccc", display: "block", marginBottom: "5px" }}>
          Upload a Photo (Optional)
        </label>
        <input
          id="imageInput"
          type="file"
          accept="image/png, image/jpeg, image/jpg"
          onChange={handleImageChange}
          style={{ width: "100%", color: "white" }}
        />
      </div>

      <button style={styles.btn} onClick={handleSubmit}>
        List Item for Sale
      </button>
    </div>
  );
}

const styles = {
  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "12px",
    borderRadius: "8px",
    border: "none",
    fontSize: "15px",
    boxSizing: "border-box"
  },
  uploadBox: {
    padding: "10px",
    background: "#333",
    borderRadius: "8px",
    marginBottom: "12px"
  },
  btn: {
    width: "100%",
    padding: "14px",
    borderRadius: "12px",
    border: "none",
    background: "linear-gradient(to right, #ff7a00, #ff9500)",
    color: "white",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
    marginTop: "5px"
  }
};