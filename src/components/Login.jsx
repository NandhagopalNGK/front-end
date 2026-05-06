import React from 'react'
import { useState } from 'react';
import { data, useNavigate } from 'react-router-dom';
import "../css/Login.css";

const Login = () => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    async function handleLogin(e) {
        e.preventDefault();
        const res = await fetch("http://localhost:8080/api/users/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });
      if (res.ok) {
      const data = await res.json();
      
      localStorage.setItem("token", data.token);
      localStorage.setItem("userId", data.userId);
      localStorage.setItem("username", data.username);
      localStorage.setItem("email", data.email);
      localStorage.setItem("role", data.role);

      
      localStorage.setItem("role", data.role);

      alert("✅ Login successful!");

      
      if (data.role === "ADMIN") {
        navigate("/dashboard");
      } else {
        navigate("/dashboard");
      }
    } else {
      alert("❌ Login failed!");
    }
  };

  return (
    <div className='form-container'>
      <h2>Login</h2>
      <form>

      <input placeholder='Email' type='email' value={email} onChange ={e => setEmail(e.target.value)} autoComplete='email'/>
      <input placeholder='Password' type='password' value={password} onChange={e => setPassword(e.target.value)} autoComplete='current-password'/>
      <button onClick={handleLogin}>Login</button>
      </form>
    </div>
  )
}

export default Login

