import React, { useState } from "react";

const Header = () => {
  const [theme, setTheme] = useState(true);
  const [name, setName] = useState("☀ Light_Mode");

  // My handler
  const handler = () => {
    theme
      ? ((document.body.style.backgroundColor = "black"),
        setName("🌙 Dark Mode"))
      : ((document.body.style.backgroundColor = "white"),
        setName("☀ Light Mode"));
    setTheme(!theme);
  };

  // Gpt handler
  // const handler = () => {
  //   const newTheme = !theme; // calculate next theme
  //   setTheme(newTheme); // update theme state

  //   if (newTheme) {
  //     document.body.style.backgroundColor = "white";
  //     setName("☀ Light Mode");
  //   } else {
  //     document.body.style.backgroundColor = "black";
  //     setName("🌙 Dark Mode");
  //   }
  // };
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "0 40px",
        height: "70px",
        backgroundColor: theme ? "#ffffff" : "#1e1e1e",
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
        transition: "all 0.3s ease",
      }}
    >
      <h1
        style={{
          fontSize: "24px",
          fontWeight: "700",
          letterSpacing: "1px",
          margin: 0,
          color: theme ? "#333" : "#f5f5f5",
        }}
      >
        Task Management App
      </h1>

      <button
        onClick={handler}
        style={{
          padding: "8px 18px",
          borderRadius: "20px",
          border: "none",
          fontSize: "14px",
          fontWeight: "600",
          cursor: "pointer",
          backgroundColor: theme ? "#4f46e5" : "#6366f1",
          color: "#fff",
          transition: "all 0.3s ease",
        }}
        onMouseOver={(e) => (e.target.style.transform = "scale(1.05)")}
        onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
      >
        {name}
      </button>
    </div>
  );
};
export default Header;
