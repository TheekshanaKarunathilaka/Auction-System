import React from "react";
import { useNavigate } from "react-router-dom";
import "./AdminHeader.css";

const AdminHeader = () => {
  const navigate = useNavigate();

  return (
    <header className="admin-header">
      <div className="admin-logo" onClick={() => navigate("/")}>
        <h2>Site Logo</h2>
      </div>
      <div className="admin-title">
        <h3>Admin Dashboard</h3>
      </div>
    </header>
  );
};

export default AdminHeader;
