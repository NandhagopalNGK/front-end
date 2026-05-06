import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaHeart } from 'react-icons/fa';
import '../css/Home.css';
import '../css/Wishlist.css';

const Home = () => {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [wishlistState, setWishlistState] = useState({});
  const [searchQuery, setSearchQuery] = useState("");   // 🔥 search state
  const [locationFilter, setLocationFilter] = useState(""); // 🔥 location filter

  const addToWishlist = async (productId) => {
    const role = localStorage.getItem("role");
  if (!role || (role !== "USER" && role !== "ADMIN")) {
    alert("⚠️ Please login to add products to wishlist!");
    return;
  }

    const currentUserId = localStorage.getItem("userId");
    if (!currentUserId) {
      alert("User ID not found. Please login again.");
      return;
    }

    try {
      const response = await fetch('http://localhost:8080/api/wishlist', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem("token")}`
        },
        body: JSON.stringify({ productId, userId: currentUserId })
      });

      if (response.ok) {
        setWishlistState((prev) => ({
          ...prev,
          [productId]: true,
        }));
      } else {
        alert("Failed to add to wishlist");
      }
    } catch (err) {
      console.error("Error:", err);
    }
  };

    useEffect(() => {
    fetch("http://localhost:8080/api/categories", {
      method: "GET",
      headers: { "Content-Type": "application/json" } // 🔥 removed Authorization
    })
      .then(res => res.json())
      .then(data => setCategories(data))
      .catch(err => console.error("Error fetching categories:", err));
  }, []);


  useEffect(() => {
    fetch("http://localhost:8080/api/products/getall", {
      method: "GET",
      headers: { "Content-Type": "application/json" } // 🔥 removed Authorization
    })
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setProducts(data);
        } else {
          setProducts([]);
        }
      })
      .catch(err => console.error("Error fetching products:", err));
  }, []);


  // 🔥 Filter logic
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesLocation = locationFilter ? product.location?.toLowerCase().includes(locationFilter.toLowerCase()) : true;
    return matchesSearch && matchesLocation;
  });

  return (
    <div className="home">
      <section className="hero">
        <h1>Welcome to OLX</h1>
        <h3>Your one-stop marketplace for buying and selling</h3>
        
        {/* 🔥 Search bar */}
        <input
          className='search-bar'
          type="text"
          placeholder="Search for products..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        {/* 🔥 Location filter */}
        <input
          className='location-filter'
          type="text"
          placeholder="Filter by location..."
          value={locationFilter}
          onChange={(e) => setLocationFilter(e.target.value)}
        />
      </section>

      <section className="categories">
        <h1>Browse by Category</h1>
        <div className="category-grid">
          {categories.map(category => (
            <Link key={category.id} to={`/categories/${category.id}`} className="category-card">
              <img
                src={`http://localhost:8080${category.imageUrl}`}
                alt={category.name}
                className="category-image"
              />
              <h3>{category.name}</h3>
            </Link>
          ))}
        </div>
      </section>

      <section className="products">
        <h1>Latest Products</h1>
        <div className="product-grid">
          {filteredProducts.length === 0 ? (
            <p>No products found.</p>
          ) : (
            filteredProducts.map(product => (
              <div key={product.id} className="product-card">
                <div
                  className={`fa fa-heart ${wishlistState[product.id] ? "red-heart" : "gray-heart"}`}
                  onClick={() => addToWishlist(product.id)}
                >
                  <FaHeart />
                </div>

                {product.images && product.images.length > 0 && (
                  <img
                    src={product.images[0]}
                    alt={product.title}
                    className="product-image"
                  />
                )}
                <h3>{product.title}</h3>
                <p>₹{product.price}</p>
                {/* <p className="product-location">📍 {product.location}</p> */}
                <Link to={`/products/${product.id}`}>
                  <button className='details-btn'>View Details</button>
                </Link>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
