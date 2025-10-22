import React, { useState } from "react";
import SellerHeader from "../../components/SellerHeader";
import CreateAuction from "./CreateAuction";
import MyAuctions from "./MyAuctions";
import "./Seller.css";

const Seller = () => {
  const [activeTab, setActiveTab] = useState("dashboard"); // dashboard, create, myauctions
  const sellerName = "John Doe"; // Mock name, replace with API

  return (
    <div>
      <SellerHeader />

      <div className="seller-container">
        {activeTab === "dashboard" && (
          <div className="seller-dashboard">
            <h2>Welcome, {sellerName}</h2>
            <p>Manage your auctions efficiently and track your sales.</p>
            <div className="seller-actions">
              <button onClick={() => setActiveTab("create")}>Create Auction</button>
              <button onClick={() => setActiveTab("myauctions")}>My Auctions</button>
            </div>
          </div>
        )}

        {activeTab === "create" && <CreateAuction goBack={() => setActiveTab("dashboard")} />}
        {activeTab === "myauctions" && <MyAuctions goBack={() => setActiveTab("dashboard")} />}
      </div>
    </div>
  );
};

export default Seller;
