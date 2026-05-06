import React, { useState, useEffect } from "react";

const ThemeToggle = () => {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }, [darkMode]);

  return (
    <button
      onClick={() => setDarkMode(!darkMode)}
      style={{
        padding: "0.5rem 1rem",
        borderRadius: "6px",
        border: "none",
        cursor: "pointer",
        background: darkMode ? "var(--primary-dark)" : "var(--primary)",
        color: "var(--white)",
        transition: "background 0.3s ease"
      }}
    >
      {darkMode ? "☀️" : "🌙"}
    </button>
  );
};

export default ThemeToggle;
