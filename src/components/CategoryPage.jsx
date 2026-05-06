import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const CategoryPage = () => {
  const { id } = useParams();
  const [category, setCategory] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:8080/api/categories/${id}`, {
      headers: { "Content-Type": "application/json" }
    })
      .then(res => res.json())
      .then(data => setCategory(data))
      .catch(err => console.error("Error fetching category:", err));
  }, [id]);

  if (!category) return <p>Loading...</p>;

  return (
    <div className="category-page">
      <h1>{category.name}</h1>
      <h2>{category.description}</h2>

      <h3>Products in {category.name}</h3>
      {(!category.products || category.products.length === 0) ? (
        <p>No products found.</p>
      ) : (
        <div className="product-grid">
          {category.products.map(p => (
            <div key={p.id} className="product-card">
              {p.images && p.images.length > 0 && (
                <img
                  src={`http://localhost:8080${p.images[0]}`}
                  alt={p.title}
                  className="product-image"
                />
              )}
              <h4>{p.title}</h4>
              <p>₹{p.price}</p>
              <Link to={`/products/${p.id}`}>
                <button className="details-btn">View Details</button>
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CategoryPage;
