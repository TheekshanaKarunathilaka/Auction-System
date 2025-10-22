import React, { useState } from "react";
import "./BidModal.css";

const BidModal = ({ currentBid, increment, onClose, onBidPlaced }) => {
  const [bidAmount, setBidAmount] = useState(currentBid + increment);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (bidAmount <= currentBid) {
      setError("Your bid must be higher than the current bid.");
      return;
    }
    if (bidAmount < currentBid + increment) {
      setError(`Minimum next bid should be at least $${currentBid + increment}`);
      return;
    }
    setError("");
    setMessage("Bid placed successfully!");
    setTimeout(() => {
      onBidPlaced(bidAmount);
      setMessage("");
    }, 1000);
  };

  return (
    <div className="modal-overlay">
      <div className="bid-modal">
        <h2>Place Your Bid</h2>
        <form onSubmit={handleSubmit}>
          <label>Current Bid: ${currentBid}</label>
          <input
            type="number"
            value={bidAmount}
            onChange={(e) => setBidAmount(Number(e.target.value))}
            min={currentBid + increment}
          />
          {error && <p className="error-text">{error}</p>}
          {message && <p className="success-text">{message}</p>}
          <div className="modal-buttons">
            <button type="submit" className="submit-btn">
              Place Bid
            </button>
            <button type="button" className="cancel-btn" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BidModal;
