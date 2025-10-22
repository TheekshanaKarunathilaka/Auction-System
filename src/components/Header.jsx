// src/components/Header.jsx
import React from "react";
import "./HeaderNavbar.css";
import { FaUser, FaSearch } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();

  return (
    <header className="header">
      <div className="header-left">
        <img src="/logo.png" alt="Auction House Logo" className="logo" />
        <h2 className="site-name">Elite Auctions</h2>
      </div>

      <div className="header-center">
        <div className="search-bar">
          <input type="text" placeholder="Search for auctions, items..." />
          <button className="search-btn">
            <FaSearch />
          </button>
        </div>
      </div>

      <div className="header-right">
        <button className="btn login-btn" onClick={() => navigate("/login")}>
          Login
        </button>
        <button className="btn register-btn" onClick={() => navigate("/signup")}>
          Register
        </button>
      </div>
    </header>
  );
};

export default Header;
