import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import '../css/Dashboard.css'

const Dashboard = () => {
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);
  const [categories, setCategories] = useState([]);
  const [newCategory, setNewCategory] = useState(""); // 🔥 admin add category
  const [newCategoryDesc, setNewCategoryDesc] = useState("");
  const [newCategoryImage, setCategoryImage] = useState("");
  
  const navigate = useNavigate();

  const userId = localStorage.getItem("userId");
  const role = localStorage.getItem("role"); // saved at login
  const username = localStorage.getItem("username");
  const email = localStorage.getItem("email");


  // USER fetch
  useEffect(() => {
    if (role === "USER") {
      fetch(`http://localhost:8080/api/products/user/${userId}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      })
        .then((res) => res.json())
        .then((data) => setProducts(data))
        .catch((err) => console.error("Error fetching user products:", err));
    }
  }, [role, userId]);

  // ADMIN fetch
  useEffect(() => {
    if (role === "ADMIN") {
      fetch("http://localhost:8080/api/admin/getall", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      })
        .then((res) => res.json())
        .then((data) => setUsers(data))
        .catch((err) => console.error("Error fetching users:", err));

      fetch("http://localhost:8080/api/categories", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      })
        .then((res) => res.json())
        .then((data) => setCategories(data))
        .catch((err) => console.error("Error fetching categories:", err));

        fetch("http://localhost:8080/api/products/getall", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    })
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Error fetching products:", err));
  }
}, [role]);  

  // Delete product (USER)
  const handleDeleteProduct = async (id) => {
    const res = await fetch(`http://localhost:8080/api/products/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    });
    if (res.status === 204) {
      setProducts(products.filter((p) => p.id !== id));
      alert("✅ Product deleted!");
    } else {
      alert("❌ Failed to delete product!");
    }
  };

  // Delete user (ADMIN)
  const handleDeleteUser = async (id) => {
    await fetch(`http://localhost:8080/api/admin/user/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    });
    setUsers(users.filter((u) => u.id !== id));
  };

  // Delete category (ADMIN)
  const handleDeleteCategory = async (id) => {
    await fetch(`http://localhost:8080/api/admin/category/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    });
    setCategories(categories.filter((c) => c.id !== id));
  };

  // Add category (ADMIN)
  const handleAddCategory = async () => {
    if (!newCategory.trim()) {
      alert("Enter category name!");
      return;
    }
    const res = await fetch("http://localhost:8080/api/admin/category", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: newCategory,
        description: newCategoryDesc,
        imageUrl: newCategoryImage
      }),
    });
    if (res.ok) {
      const cat = await res.json();
      setCategories([...categories, cat]);
      setNewCategory("");
      setNewCategoryDesc("");
      alert("✅ Category added!");
    } else {
      alert("❌ Failed to add category!");
    }
  };

  // Delete product (ADMIN)
  const handleDeleteProductAdmin = async (id) => {
  const res = await fetch(`http://localhost:8080/api/products/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
  });
  if (res.status === 204) {
    setProducts(products.filter((p) => p.id !== id));
    alert("✅ Product deleted by Admin!");
  } else {
    alert("❌ Failed to delete product!");
  }
};

  return (
    <div className="dashboard">
      <h2>Dashboard ({role})</h2>
    
      {role === "USER" && (
        
        <section>
        
          {products.length === 0 ? (
            <p>No products added yet.</p>
          ) : (
            <ul>
              {products.map((p) => (
                <li key={p.id}>
                  {p.title} – ₹{p.price}
                  <button onClick={() => navigate(`/products/${p.id}`)}>
                    View
                  </button>
                  <button onClick={() => handleDeleteProduct(p.id)}>🗑 Delete</button>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {role === "ADMIN" && (
        <>
          <section>
            <h3>Users</h3>
            <ul>
              {users.map((u) => (
                <li key={u.id}>
                  {u.username} ({u.email})
                  <button className="del" onClick={() => handleDeleteUser(u.id)}>🗑 Delete</button>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3>Categories</h3>
            <div className="add-category">
              <input
                type="text"
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                placeholder="New category name"
              />
              <input
                type="text"
                value={newCategoryDesc}
                onChange={(e) => setNewCategoryDesc(e.target.value)}
                placeholder="Category description"
              />
              <input
                type="text"
                value={newCategoryImage}
                onChange={(e) => setCategoryImage(e.target.value)}
                placeholder="Category image URL"
              />
              <button onClick={handleAddCategory}>➕ Add Category</button>
            </div>
            <ul>
              {categories.map((c) => (
                <li key={c.id}>
                  <img src={`http://localhost:8080${c.imageUrl}`} alt={c.name} width="50" />
                  {c.name} – {c.description}
                  <button onClick={() => handleDeleteCategory(c.id)}>🗑 Delete</button>
                </li>
              ))}
            </ul>
          </section>
              {/* 🔥 Products Section */}
          <section>
            <h3>All Products</h3>
            <ul>
              {products.map((p) => (
                <li key={p.id}>
                  {p.title} – ₹{p.price} (Owner: {p.ownerId})
                  <button className="view" onClick={() => navigate(`/products/${p.id}`)}>View</button>
                  <button onClick={() => handleDeleteProductAdmin(p.id)}>🗑 Delete</button>
                </li>
              ))}
            </ul>
          </section>
        </>
      )}
    </div>
  );
};

export default Dashboard;
