import React, { useEffect, useState } from "react";
import "./MyAuctions.css";

const MyAuctions = ({ goBack }) => {
  const [auctions, setAuctions] = useState([]);

  useEffect(() => {
    const data = [
      { id: 1, title: "Antique Vase", status: "active", endDate: "2025-10-20T14:00:00" },
      { id: 2, title: "Vintage Watch", status: "upcoming", endDate: "2025-10-22T18:00:00" },
      { id: 3, title: "Painting by Picasso", status: "closed", endDate: "2025-10-10T10:00:00" },
    ];
    setAuctions(data);
  }, []);

  const handleEdit = (id) => alert(`Edit auction ID: ${id}`);
  const handleCancel = (id) => {
    if (window.confirm("Are you sure you want to cancel this auction?")) {
      setAuctions((prev) => prev.filter((a) => a.id !== id));
    }
  };

  return (
    <div className="my-auctions-container">
      <button onClick={goBack} className="back-btn">← Back to Dashboard</button>
      <h2>My Auctions</h2>
      <div className="my-auctions-list">
        {auctions.map((auction) => (
          <div key={auction.id} className="auction-item">
            <h3>{auction.title}</h3>
            <p>Status: {auction.status}</p>
            <p>Ends: {auction.endDate}</p>
            <div className="auction-actions">
              <button onClick={() => handleEdit(auction.id)}>Edit</button>
              <button onClick={() => handleCancel(auction.id)}>Cancel</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyAuctions;
