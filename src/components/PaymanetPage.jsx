import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import "../css/PaymentPage.css";

const PaymentPage = () => {
  const { id } = useParams(); // productId
  const navigate = useNavigate();
  const [method, setMethod] = useState("CARD");
  const [cardNumber, setCardNumber] = useState("");
  const [loading, setLoading] = useState(false);
 
  const sellerId = localStorage.getItem("sellerId"); // 🔥 get sellerId

const handlePay = async () => {
  setLoading(true);
  // validation...
  try {
    const res = await fetch("http://localhost:8080/api/transactions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        buyerId: localStorage.getItem("userId"),
        sellerId: sellerId,
        productId: id
      })
    });

    if (res.ok) {
      await res.json();
      alert("✅ Payment Successful!");
      navigate(`/confirmation/${id}`);
    }
  } catch (err) {
    console.error("Error creating transaction:", err);
  } finally{
    setLoading(false);
  }
};


  return (
    <div className="payment-page">
      <h2>Choose Payment Method</h2>
      <label>
        <input 
          type="radio" 
          value="CARD" 
          checked={method === "CARD"} 
          onChange={() => setMethod("CARD")} 
        /> Credit/Debit Card
      </label>
      {method === "CARD" && (
        <input 
          type="text" 
          placeholder="Enter fake card number" 
          value={cardNumber} 
          onChange={(e) => setCardNumber(e.target.value)} 
        />
      )}

      <label>
        <input 
          type="radio" 
          value="NETBANKING" 
          checked={method === "NETBANKING"} 
          onChange={() => setMethod("NETBANKING")} 
        /> Net Banking
      </label>

      <label>
        <input 
          type="radio" 
          value="COD" 
          checked={method === "COD"} 
          onChange={() => setMethod("COD")} 
        /> Cash on Delivery
      </label>

      <button onClick={handlePay} disabled={loading}>{loading ? <span className="spinner"></span> : "Pay"}</button>
    </div>
  );
};

export default PaymentPage;
