import React, { useEffect, useState } from "react";
import "../css/Transactions.css";

const Transactions = () => {
  const [transactions, setTransactions] = useState([]);
  const userId = localStorage.getItem("userId");

 useEffect(() => {
  fetch(`http://localhost:8080/api/transactions/buyer/${userId}`, {
    method: "GET",
    headers: { "Authorization": `Bearer ${localStorage.getItem("token")}` }
  })
    .then(res => res.json())
    .then(data => {
      console.log("Transactions response:", data); // 🔥 check here
      setTransactions(data);
    })
    .catch(err => console.error("Error fetching transactions:", err));
}, [userId]);


  return (
    <div className="transactions-page">
      <h2>My Transactions</h2>
      <ul>
        {transactions.map(tx => (
            <li key={tx.id} className="transaction-card">
              <p><strong>Product:</strong> {tx.productTitle}</p>
              <p><strong>Date:</strong> {new Date(tx.createdAt).toLocaleString()}</p>
              <span className={`status-badge ${
                tx.status === "PENDING" ? "status-pending" :
                tx.status === "COMPLETED" ? "status-completed" :
                "status-cancelled"
              }`}>
                {tx.status}
              </span>
            </li>
        ))}
      </ul>
    </div>
  );
};

export default Transactions;
