import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import '../css/PostAd.css'

const PostAd = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [location, setLocation] = useState("");
  const [categories, setCategories] = useState([]);
  const [images, setImages] = useState(null); // 🔥 image state
  const navigate = useNavigate();

  // Fetch categories
  useEffect(() => {
    fetch("http://localhost:8080/api/categories", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    })
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch((err) => console.error("Error fetching categories:", err));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 🔥 Use FormData for file upload
    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("price", price);
    formData.append("location", location);
    formData.append("categoryId", categoryId);
    
    if (images) {
    for (let i = 0; i < images.length; i++) {
      formData.append("images", images[i]); // ✅ matches backend param
    }
  }

    const res = await fetch("http://localhost:8080/api/products/post", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: formData
    });

    if (res.ok) {
      alert("✅ Product added successfully!");
      navigate("/dashboard");
    } else {
      alert("❌ Failed to add product!");
    }
  };

  return (
    <div className="product-add">
      <h2>Add New Product</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Product Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />

        {/* Category dropdown */}
        <select
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
          required
        >
          <option value="">Select Category</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        {/* 🔥 Image upload */}
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={(e) => setImages(e.target.files)} // FileList
        />

        <button type="submit">Add Product</button>
      </form>
    </div>
  );
};

export default PostAd;
