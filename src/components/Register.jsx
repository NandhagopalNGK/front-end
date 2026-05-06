import React from 'react'
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaUserLock } from "react-icons/fa";

const Register = () => {

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleRegister= async (e) => {
      e.preventDefault();
        const res = await fetch("http://localhost:8080/api/users/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password, username })
        });
        if(res.ok){
            alert("Registration successful! Please login.");
            navigate("/login");
        } else {
            alert("Registration failed. Please try again.");
        }
    };

  return (
    <div className='form-container'>
      <div className="logo">
        {/* 🔥 Use FontAwesome or similar */}
          <FaUserLock />
        {/* alternative: fa-user-circle for avatar */}
      </div>
      <h2>Register</h2>
      <form>

      <input placeholder='Username' value={username} onChange={e => setUsername(e.target.value)} autoComplete='username' required/>
      <input placeholder='Email' type='email' value={email} onChange ={e => setEmail(e.target.value)} autoComplete='email' required/>
      <input placeholder='Password' type='password' value={password} onChange={e => setPassword(e.target.value)} autoComplete='new-password' required/>
      <button onClick={handleRegister}>Register</button>
      </form>
    </div>
  )
}

export default Register

