// src/App.jsx
import { useState } from "react";
import { supabase } from "./supabaseClient";

function App() {
  const [userName, setUserName] = useState("");
  const [productName, setProductName] = useState("");
  const [price, setPrice] = useState("");

  const handleBuy = async () => {
    const { data, error } = await supabase
      .from("orders")
      .insert([
        {
          user_name: userName,
          product_name: productName,
          price: price,
        },
      ]);

    if (error) {
      alert("Error: " + error.message);
    } else {
      alert("Product successfully purchased!");
      setUserName("");
      setProductName("");
      setPrice("");
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "400px", margin: "50px auto" }}>
      <h2>Buy Product</h2>

      <input
        type="text"
        placeholder="User Name"
        value={userName}
        onChange={(e) => setUserName(e.target.value)}
        style={{ width: "100%", padding: "8px", marginTop: "10px" }}
      />

      <input
        type="text"
        placeholder="Product Name"
        value={productName}
        onChange={(e) => setProductName(e.target.value)}
        style={{ width: "100%", padding: "8px", marginTop: "10px" }}
      />

      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        style={{ width: "100%", padding: "8px", marginTop: "10px" }}
      />

      <button
        onClick={handleBuy}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          cursor: "pointer",
          backgroundColor: "#4CAF50",
          color: "white",
          border: "none",
        }}
      >
        Buy Now
      </button>
    </div>
  );
}

export default App;
