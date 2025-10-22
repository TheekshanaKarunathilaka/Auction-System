import React, { useState, useEffect } from "react";
import AdminHeader from "../../components/AdminHeader";
import ManageUsers from "./ManageUsers";
import ManageAuctions from "./ManageAuctions";
import "./Dashboard.css";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("dashboard"); // dashboard, users, auctions
  const [stats, setStats] = useState({ auctions: 0, users: 0, revenue: 0 });

  useEffect(() => {
    // Mock API call for dashboard stats
    setStats({ auctions: 120, users: 45, revenue: 15000 });
  }, []);

  return (
    <div>
      <AdminHeader />

      {activeTab === "dashboard" && (
        <div className="admin-dashboard">
          <h2>Dashboard Overview</h2>
          <div className="stats-cards">
            <div className="card">Auctions: {stats.auctions}</div>
            <div className="card">Users: {stats.users}</div>
            <div className="card">Revenue: ${stats.revenue}</div>
          </div>
          <div className="quick-actions">
            <button onClick={() => setActiveTab("users")}>Manage Users</button>
            <button onClick={() => setActiveTab("auctions")}>Manage Auctions</button>
          </div>
        </div>
      )}

      {activeTab === "users" && <ManageUsers goBack={() => setActiveTab("dashboard")} />}
      {activeTab === "auctions" && <ManageAuctions goBack={() => setActiveTab("dashboard")} />}
    </div>
  );
};

export default Dashboard;
