import React from "react";
import { useNavigate } from "react-router-dom";
import "./SellerHeader.css";

const SellerHeader = () => {
  const navigate = useNavigate();

  return (
    <header className="seller-header">
      <div className="logo" onClick={() => navigate("/")}>
        <h2>SiteLogo</h2>
      </div>
      <h3>Seller Dashboard</h3>
    </header>
  );
};

export default SellerHeader;
