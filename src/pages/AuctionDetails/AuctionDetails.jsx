import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import BidModal from "../../components/BidModal";
import "./AuctionDetails.css";

const AuctionDetails = () => {
  const { id } = useParams();
  const [auction, setAuction] = useState(null);
  const [bids, setBids] = useState([]);
  const [timeLeft, setTimeLeft] = useState("");
  const [isBidModalOpen, setIsBidModalOpen] = useState(false);

  // Mock auction details (replace with API fetch)
  useEffect(() => {
    const mockAuction = {
      id: id,
      title: "Antique Vase",
      description:
        "This beautiful antique vase dates back to the 18th century. Perfect for collectors.",
      image: "https://via.placeholder.com/400x300",
      seller: "AntiqueHouse Ltd.",
      currentBid: 120,
      bidIncrement: 10,
      endDate: "2025-10-23T12:00:00",
    };
    setAuction(mockAuction);

    const mockBids = [
      { user: "John D.", amount: 120 },
      { user: "Maria K.", amount: 110 },
      { user: "Alex P.", amount: 100 },
    ];
    setBids(mockBids);
  }, [id]);

  // Countdown Timer
  useEffect(() => {
    if (!auction) return;
    const timer = setInterval(() => {
      const now = new Date();
      const end = new Date(auction.endDate);
      const diff = end - now;
      if (diff <= 0) {
        setTimeLeft("Auction Ended");
        clearInterval(timer);
      } else {
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / (1000 * 60)) % 60);
        const seconds = Math.floor((diff / 1000) % 60);
        setTimeLeft(`${hours}h ${minutes}m ${seconds}s`);
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [auction]);

  // Handle Bid Placement
  const handleBidPlaced = (newBid) => {
    setBids((prev) => [{ user: "You", amount: newBid }, ...prev.slice(0, 9)]);
    setAuction((prev) => ({
      ...prev,
      currentBid: newBid,
    }));
    setIsBidModalOpen(false);
  };

  if (!auction) return <p>Loading...</p>;

  return (
    <>
   

      <div className="auction-details-container">
        <div className="auction-info">
          <img src={auction.image} alt={auction.title} />
          <div className="auction-text">
            <h2>{auction.title}</h2>
            <p>{auction.description}</p>
            <p>
              <strong>Seller:</strong> {auction.seller}
            </p>
            <p>
              <strong>Current Bid:</strong> ${auction.currentBid}
            </p>
            <p>
              <strong>Ends In:</strong> {timeLeft}
            </p>

            <button
              className="place-bid-btn"
              onClick={() => setIsBidModalOpen(true)}
            >
              Place Bid
            </button>

            <div className="share-buttons">
              <p>Share:</p>
              <a href="#">Facebook</a>
              <a href="#">Twitter</a>
              <a href="#">Instagram</a>
            </div>
          </div>
        </div>

        {/* Bid History */}
        <div className="bid-history">
          <h3>Bid History (Top 10)</h3>
          <ul>
            {bids.length > 0 ? (
              bids.map((b, i) => (
                <li key={i}>
                  {b.user}: ${b.amount}
                </li>
              ))
            ) : (
              <p>No bids yet</p>
            )}
          </ul>
        </div>
      </div>

      {/* Bid Modal */}
      {isBidModalOpen && (
        <BidModal
          currentBid={auction.currentBid}
          increment={auction.bidIncrement}
          onClose={() => setIsBidModalOpen(false)}
          onBidPlaced={handleBidPlaced}
        />
      )}


    </>
  );
};

export default AuctionDetails;
