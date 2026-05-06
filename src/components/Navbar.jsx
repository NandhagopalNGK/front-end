import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../css/Navbar.css';
import ThemeToggle from './ThemeToggle';
import confetti from 'canvas-confetti';

const Navbar = () => {
  const token = localStorage.getItem("token");
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");


  const handleSellClick = () => {
  const duration = 2 * 1000;
  const end = Date.now() + duration;

  (function frame() {
    confetti({
      particleCount: 5,
      angle: 60,
      spread: 55,
      origin: { x: 0 }
    });
    confetti({
      particleCount: 5,
      angle: 120,
      spread: 55,
      origin: { x: 1 }
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();
};



  const handleMessagesClick = () => {
    if (!userId) {
      alert("⚠️ Please login to view your messages!");
      navigate("/login");   // 🔥 redirect to login
    } else {
      navigate("/messages"); // 🔥 go to messages
    }
  };

  return (
    <header style={{ display: "flex", justifyContent: "space-between", padding: "1rem" }} className='navbar'>
      <Link to='/' style={{marginLeft:20, color:'white', textDecoration:"none"}}>
        <h1>NexChange</h1>
        
      </Link>

      <nav className={`nav-links ${isOpen ? "active" : ""}`}>
        <Link to="/messages" onClick={() => { setIsOpen(false); handleMessagesClick(); }}>Chat</Link>
        <Link to="/wishlist" onClick={() => setIsOpen(false)}>Wishlist</Link>
        <Link to="/dashboard" onClick={() => setIsOpen(false)}>Dashboard</Link>
        <Link to="/transactions" onClick={() => setIsOpen(false)}>My Transactions</Link>
        <Link to="/seller-transactions" onClick={() => setIsOpen(false)}>Seller Dashboard</Link>
        <Link to="/login" onClick={() => setIsOpen(false)}>Login</Link>
        <Link to="/register" onClick={() => setIsOpen(false)}>Register</Link>
        <ThemeToggle /> {/* 🔥 button visible here */}
        <div>
        <Link to="/post-ad" onClick={() => { setIsOpen(false); handleSellClick();}}><button>Sell</button></Link>
        </div>
      </nav>

      <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
        ☰
      </div>
    </header>
  );
};

export default Navbar;
