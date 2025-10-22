import React from "react";
import "./HeaderNavbar.css";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar">
      <ul>
        <li><NavLink to="/" end>Home</NavLink></li>
        <li><NavLink to="/categories">All Categories</NavLink></li>
        <li><NavLink to="/live-auctions">Live Auctions</NavLink></li>
        <li><NavLink to="/my-bids">My Bids</NavLink></li>
        <li><NavLink to="/how-it-works">How It Works</NavLink></li>
        

      </ul>
    </nav>
  );
};

export default Navbar;
