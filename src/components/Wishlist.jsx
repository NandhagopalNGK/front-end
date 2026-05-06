import React, { useEffect, useState } from "react";
import { FaHeart } from "react-icons/fa";
import "../css/Wishlist.css";
import { useNavigate } from "react-router-dom";

const Wishlist = () => {
  const [wishlist, setWishlist] = useState([]);
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    if (!userId) return;

    fetch(`http://localhost:8080/api/wishlist/user/${userId}`, {
      headers: { "Authorization": `Bearer ${localStorage.getItem("token")}` }
    })
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setWishlist(data); // ✅ keep as array
        } else {
          console.error("Wishlist API did not return an array:", data);
          setWishlist([]);
        }
      })
      .catch(err => console.error("Error fetching wishlist:", err));
  }, [userId]);

  const removeFromWishlist = async (productId) => {
    try {
      const response = await fetch(`http://localhost:8080/api/wishlist/user/${userId}/product/${productId}`, {
  method: "DELETE",
  headers: { "Authorization": `Bearer ${localStorage.getItem("token")}` }
});

      if (response.ok) {
        setWishlist(prev => prev.filter(item => item.productId !== productId));
      }
    } catch (err) {
      console.error("Error removing:", err);
    }
  };

  if (!wishlist || wishlist.length === 0) {
    return (
      <div className="wishlist-empty">
        <div className="empty-heart">💤❤️</div>
        <p>You haven't liked any ads yet</p>
        <button className="discover-btn" onClick={() => navigate(`/`)}>Discover</button>
      </div>
    );
  }

  return (
    <div className="wishlist-container">
      <h2>My Wishlist</h2>
      <div className="wishlist-grid">
        {wishlist.map(item => (
          <div key={item.id} className="wishlist-item">
            <i
              className="fa fa-heart red-heart"
              onClick={() => removeFromWishlist(item.productId)} // ✅ remove
            >
              <FaHeart />
            </i>
            <img src={item.images[0]} alt={item.productTitle} />
            <h3>{item.productTitle}</h3>
            <p>₹{item.price}</p>
            <a href={`/products/${item.productId}`} className="view-btn">View Details</a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;
