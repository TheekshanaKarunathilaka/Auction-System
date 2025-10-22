import React, { useEffect, useState } from "react";
import "./ManageAuctions.css";

const ManageAuctions = ({ goBack }) => {
  const [auctions, setAuctions] = useState([]);

  useEffect(() => {
    // Mock API call
    setAuctions([
      { id: 1, title: "Antique Vase", status: "pending", seller: "Alice" },
      { id: 2, title: "Vintage Watch", status: "active", seller: "Bob" },
      { id: 3, title: "Painting by Picasso", status: "closed", seller: "Charlie" },
    ]);
  }, []);

  const handleApprove = (id) =>
    setAuctions((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: "active" } : a))
    );

  const handleReject = (id) =>
    setAuctions((prev) => prev.filter((a) => a.id !== id));

  return (
    <div className="manage-auctions-container">
      <button onClick={goBack} className="back-btn">← Back to Dashboard</button>
      <h2>Manage Auctions</h2>
      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Seller</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {auctions.map((auction) => (
            <tr key={auction.id}>
              <td>{auction.title}</td>
              <td>{auction.seller}</td>
              <td>{auction.status}</td>
              <td>
                {auction.status === "pending" && (
                  <>
                    <button onClick={() => handleApprove(auction.id)}>Approve</button>
                    <button onClick={() => handleReject(auction.id)}>Reject</button>
                  </>
                )}
                {auction.status !== "pending" && <span>N/A</span>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ManageAuctions;
