import React from "react";
import "./AuctionCard.css";

const AuctionCard = ({ auction, onClick }) => {
  return (
    <div className="auction-card" onClick={onClick} style={{ cursor: "pointer" }}>
      <img src={auction.image} alt={auction.title} className="auction-image" />
      <div className="auction-details">
        <h3>{auction.title}</h3>
        <p>Current Bid: ${auction.currentBid}</p>
        <p>Auction Ends: {auction.endDate}</p>
      </div>
    </div>
  );
};

export default AuctionCard;
