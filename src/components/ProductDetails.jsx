import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Message from "./Message";
import "../css/ProductDetails.css";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!id) return;
    fetch(`http://localhost:8080/api/products/${id}`, {
      headers: { "Content-Type": "application/json" },
    })
      .then((res) => res.json())
      .then((data) => setProduct(data))
      .catch((err) => console.error("Error fetching product:", err));
  }, [id]);

  if (!product) return null;

  const nextImage = () => {
    setCurrentIndex((prev) =>
      prev === product.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? product.images.length - 1 : prev - 1
    );
  };

  if (!product) return null;
  


  return (
    <div className="product-details">
      {product.images && product.images.length > 0 && (
        <div className="slider">
          <button className="arrow left" onClick={prevImage}>
            &#10094;
          </button>
          <img
            src={`http://localhost:8080${product.images[currentIndex]}`}
            alt={product.title}
            className="slider-image"
          />
          <button className="arrow right" onClick={nextImage}>
            &#10095;
          </button>
        </div>
      )}
      <div className="product-info">
        <h2>{product.title}</h2>
        <p>{product.description}</p>
        <p>₹{product.price}</p>
        <p>Location: {product.location}</p>

        <button 
          onClick={() => navigate(`/checkout/${product.id}`, { state: { sellerId: product.ownerId }})} 
          className="buy-btn"
        >
          Make Payment
        </button>


        <button 
          onClick={() => navigate(`/categories/${product.categoryId}`)} 
          className="category-btn"
        >
          View More in Category
        </button>

        <Message productId={product.id} receiverId={product.ownerId} />

      </div>
    </div>
  );
};

export default ProductDetails;
