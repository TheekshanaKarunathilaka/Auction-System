import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AuctionCard from "../../components/AuctionCard";
import "./AuctionList.css";

const AuctionList = () => {
  const [auctions, setAuctions] = useState([]);
  const [filteredAuctions, setFilteredAuctions] = useState([]);
  const [category, setCategory] = useState("");
  const [sortOption, setSortOption] = useState("newest");
  const [priceRange, setPriceRange] = useState([0, 5000]);

  const navigate = useNavigate();

  // Mock auction data (replace with API call later)
  useEffect(() => {
    const data = [
      { id: 1, title: "Antique Vase", currentBid: 120, endDate: "2025-10-20T14:00:00", category: "Antiques", image: "https://via.placeholder.com/250x180" },
      { id: 2, title: "Vintage Watch", currentBid: 450, endDate: "2025-10-22T18:00:00", category: "Watches", image: "https://via.placeholder.com/250x180" },
      { id: 3, title: "Painting by Picasso", currentBid: 3000, endDate: "2025-10-25T10:00:00", category: "Art", image: "https://via.placeholder.com/250x180" },
      { id: 4, title: "Luxury Car Model", currentBid: 12000, endDate: "2025-10-24T09:00:00", category: "Vehicles", image: "https://via.placeholder.com/250x180" },
      { id: 5, title: "Gold Necklace", currentBid: 800, endDate: "2025-10-21T22:00:00", category: "Jewelry", image: "https://via.placeholder.com/250x180" },
    ];
    setAuctions(data);
    setFilteredAuctions(data);
  }, []);

  // Filtering and sorting logic
  useEffect(() => {
    let filtered = [...auctions];

    // Category filter
    if (category) filtered = filtered.filter((a) => a.category === category);

    // Price range filter
    filtered = filtered.filter(
      (a) => a.currentBid >= priceRange[0] && a.currentBid <= priceRange[1]
    );

    // Sorting
    switch (sortOption) {
      case "ending-soon":
        filtered.sort((a, b) => new Date(a.endDate) - new Date(b.endDate));
        break;
      case "highest-bid":
        filtered.sort((a, b) => b.currentBid - a.currentBid);
        break;
      default:
        filtered.sort((a, b) => b.id - a.id); // newest first
    }

    setFilteredAuctions(filtered);
  }, [category, sortOption, priceRange, auctions]);

  const handleAuctionClick = (id) => {
    navigate(`/auction/${id}`);
  };

  return (
    <div className="auction-list-container">
      <h2>Live Auctions</h2>

      {/* Filters & Sorting */}
      <div className="filter-bar">
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All Categories</option>
          <option value="Antiques">Antiques</option>
          <option value="Watches">Watches</option>
          <option value="Art">Art</option>
          <option value="Vehicles">Vehicles</option>
          <option value="Jewelry">Jewelry</option>
        </select>

        <select value={sortOption} onChange={(e) => setSortOption(e.target.value)}>
          <option value="newest">Newest</option>
          <option value="ending-soon">Ending Soon</option>
          <option value="highest-bid">Highest Bid</option>
        </select>

        <div className="price-filter">
          <label>Price Range:</label>
          <input
            type="number"
            value={priceRange[0]}
            onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
            min="0"
          />
          <span> - </span>
          <input
            type="number"
            value={priceRange[1]}
            onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
            min="0"
          />
        </div>
      </div>

      {/* Auction Grid */}
      <div className="auction-grid">
        {filteredAuctions.length > 0 ? (
          filteredAuctions.map((auction) => (
            <AuctionCard
              key={auction.id}
              auction={auction}
              showCountdown
              onClick={() => handleAuctionClick(auction.id)}
            />
          ))
        ) : (
          <p className="no-results">No auctions found.</p>
        )}
      </div>
    </div>
  );
};

export default AuctionList;
