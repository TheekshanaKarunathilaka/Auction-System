// src/App.js
import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home/Home";
import AuctionList from "./pages/Auctions/AuctionList";
import AuctionDetails from "./pages/AuctionDetails/AuctionDetails";
import MyBids from "./pages/MyBids/MyBids";
import Seller from "./pages/Seller/Seller";
import Dashboard from "./pages/Admin/Dashboard";
import Signup from "./pages/Login/Signup";
import Login from "./pages/Login/Login";



const App = () => {
  const location = useLocation();

  // Pages that should NOT show common header/navbar/footer
  const noHeaderFooterPaths = ["/seller", "/admin", "/admin/dashboard"];

  const hideHeaderFooter = noHeaderFooterPaths.some((path) =>
    location.pathname.startsWith(path)
  );

  return (
    <>
      {/* Conditionally render Header and Navbar */}
      {!hideHeaderFooter && <Header />}
      {!hideHeaderFooter && <Navbar />}

      <Routes>
        {/* User pages */}
        <Route path="/" element={<Home />} />
        <Route path="/live-auctions" element={<AuctionList />} />
        <Route path="/auction/:id" element={<AuctionDetails />} />
        <Route path="/my-bids" element={<MyBids />} />

        {/* Auth pages */}
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />

       

        {/* Seller dashboard */}
        <Route path="/seller" element={<Seller />} />

        {/* Admin dashboard */}
        <Route path="/admin" element={<Dashboard />} />
        <Route path="/admin/dashboard" element={<Dashboard />} />
      </Routes>

      {/* Conditionally render Footer */}
      {!hideHeaderFooter && <Footer />}
    </>
  );
};

export default App;
