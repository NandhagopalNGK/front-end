import React, { useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import "../css/AddressForm.css";

const AddressForm = () => {
  const { id } = useParams();
  const location = useLocation();
  const sellerId = location.state?.sellerId; // 🔥 get sellerId
  const [address, setAddress] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem("deliveryAddress", address);
    localStorage.setItem("sellerId", sellerId); // 🔥 save sellerId
    navigate(`/payment/${id}`);
  };


  return (
    <div className="checkout-page">
      <h2>Enter Delivery Address</h2>
      <form onSubmit={handleSubmit}>
        <textarea
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Enter your delivery address"
          required
        />
        <button type="submit">Next</button>
      </form>
    </div>
  );
};

export default AddressForm;
