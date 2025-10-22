import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AuctionCard from "../../components/AuctionCard";
import "./MyBids.css";

const MyBids = () => {
  const [myBids, setMyBids] = useState([]);
  const navigate = useNavigate();

  // Mock user bid data (replace with API call)
  useEffect(() => {
    const data = [
      { 
        id: 1, 
        title: "Antique Vase", 
        currentBid: 120, 
        endDate: "2025-10-20T14:00:00", 
        category: "Antiques", 
        status: "leading", // "leading", "outbid", "won"
        image: "https://via.placeholder.com/250x180" 
      },
      { 
        id: 2, 
        title: "Vintage Watch", 
        currentBid: 450, 
        endDate: "2025-10-22T18:00:00", 
        category: "Watches", 
        status: "outbid",
        image: "https://via.placeholder.com/250x180" 
      },
      { 
        id: 3, 
        title: "Gold Necklace", 
        currentBid: 800, 
        endDate: "2025-10-21T22:00:00", 
        category: "Jewelry", 
        status: "won",
        image: "https://via.placeholder.com/250x180" 
      },
    ];
    setMyBids(data);
  }, []);

  const handleAuctionClick = (id) => {
    navigate(`/auction/${id}`);
  };

  const handlePay = (id) => {
    alert(`Redirect to payment for auction ID: ${id}`);
    // Implement actual payment flow here
  };

  return (
    <div className="my-bids-container">
      <h2>My Bids</h2>

      {myBids.length === 0 ? (
        <p>You haven't placed any bids yet.</p>
      ) : (
        <div className="my-bids-grid">
          {myBids.map((bid) => (
            <div key={bid.id} className="my-bid-card">
              <AuctionCard auction={bid} onClick={() => handleAuctionClick(bid.id)} />
              <div className="bid-status">
                <p>Status: <strong>{bid.status}</strong></p>
                {bid.status === "won" && (
                  <button className="pay-btn" onClick={() => handlePay(bid.id)}>Pay Now</button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBids;
