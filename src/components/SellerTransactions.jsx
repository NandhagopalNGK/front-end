import React, { useEffect, useState } from "react";
import "../css/SellerTransactions.css";

const SellerTransactions = () => {
  const [transactions, setTransactions] = useState([]);
  const sellerId = localStorage.getItem("userId");

  useEffect(() => {
    fetch(`http://localhost:8080/api/transactions/seller/${sellerId}`, {
      method: "GET",
      headers: { "Authorization": `Bearer ${localStorage.getItem("token")}` }
    })
      .then(res => res.json())
      .then(data => setTransactions(data))
      .catch(err => console.error("Error fetching seller transactions:", err));
  }, [sellerId]);

  const updateStatus = async (id, status) => {
    await fetch(`http://localhost:8080/api/transactions/${id}/status?status=${status}`, {
      method: "PUT",
      headers: { "Authorization": `Bearer ${localStorage.getItem("token")}` }
    });
    setTransactions(transactions.map(tx =>
      tx.id === id ? { ...tx, status } : tx
    ));
  };

  return (
    <div className="seller-transactions">
      <h2>Seller Transactions</h2>
      {transactions.map(tx => (
        <div key={tx.id} className="transaction-card">
          <p><strong>Product:</strong> {tx.productTitle}</p>
          <p>
            <span className={`status-badge ${
              tx.status === "PENDING" ? "status-pending" :
              tx.status === "COMPLETED" ? "status-completed" :
              "status-cancelled"
            }`}>
              {tx.status}
            </span>
          </p>
          <button className="completebtn"  onClick={() => updateStatus(tx.id, "COMPLETED")}>✔Mark Completed</button>
          <button className="cancelbtn"  onClick={() => updateStatus(tx.id, "CANCELLED")}>❌ Cancel</button>
        </div>
      ))}
    </div>
  );
};

export default SellerTransactions;
