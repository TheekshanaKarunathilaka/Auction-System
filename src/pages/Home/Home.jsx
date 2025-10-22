import React, { useState } from "react";
import Slider from "react-slick";
import AuctionCard from "../../components/AuctionCard";
import "./Home.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Home = () => {
  const [featuredAuctions] = useState([
    { id: 1, title: "Antique Vase", currentBid: 120, endDate: "2025-10-20", image: "https://via.placeholder.com/250x180" },
    { id: 2, title: "Vintage Watch", currentBid: 450, endDate: "2025-10-22", image: "https://via.placeholder.com/250x180" },
    { id: 3, title: "Painting by Picasso", currentBid: 3000, endDate: "2025-10-25", image: "https://via.placeholder.com/250x180" },
  ]);

  const [upcomingAuctions] = useState([
    { id: 4, title: "Classic Car", startDate: "2025-10-28", image: "https://via.placeholder.com/250x180" },
    { id: 5, title: "Rare Diamond Ring", startDate: "2025-11-01", image: "https://via.placeholder.com/250x180" },
    { id: 6, title: "Retro Gaming Console", startDate: "2025-11-03", image: "https://via.placeholder.com/250x180" },
  ]);

  const banners = [
    "https://via.placeholder.com/1200x350/007bff/ffffff?text=Banner+1",
    "https://via.placeholder.com/1200x350/28a745/ffffff?text=Banner+2",
    "https://via.placeholder.com/1200x350/ffc107/000000?text=Banner+3",
  ];

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
  };

  return (
    <div className="home-page">
      {/* === Banner Carousel === */}
      <div className="banner-slider">
        <Slider {...sliderSettings}>
          {banners.map((banner, index) => (
            <div key={index}>
              <img src={banner} alt={`Banner ${index}`} className="banner-image" />
            </div>
          ))}
        </Slider>
      </div>

      {/* === Quick Links === */}
      <div className="quick-links">
        <div className="quick-link">Categories</div>
        <div className="quick-link">Top Sellers</div>
        <div className="quick-link">Latest Auctions</div>
        <div className="quick-link">Popular Items</div>
      </div>

      {/* === Featured Auctions === */}
      <section className="featured-auctions">
        <h2>Featured Auctions</h2>
        <div className="auction-list">
          {featuredAuctions.map((auction) => (
            <AuctionCard key={auction.id} auction={auction} />
          ))}
        </div>
      </section>

      {/* === Upcoming Auctions === */}
      <section className="upcoming-auctions">
        <h2>Upcoming Auctions</h2>
        <div className="auction-list">
          {upcomingAuctions.map((auction) => (
            <div key={auction.id} className="upcoming-card">
              <img src={auction.image} alt={auction.title} className="auction-image" />
              <div className="auction-info">
                <h3>{auction.title}</h3>
                <p>Starts on: <span className="date">{auction.startDate}</span></p>
                <button className="notify-btn">Notify Me</button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
