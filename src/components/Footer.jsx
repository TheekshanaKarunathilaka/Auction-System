import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-group">
          <h4>Site Navigation</h4>
          <ul>
            <li>Home</li>
            <li>All Categories</li>
            <li>Live Auctions</li>
            <li>Featured Items</li>
            <li>Site Map</li>
          </ul>
        </div>

        <div className="footer-group">
          <h4>Customer Support</h4>
          <ul>
            <li>Contact Us</li>
            <li>FAQ</li>
            <li>Help Center</li>
            <li>Security Center</li>
            <li>Payment Methods</li>
          </ul>
        </div>

        <div className="footer-group">
          <h4>Legal & Trust</h4>
          <ul>
            <li>Terms & Conditions</li>
            <li>Privacy Policy</li>
            <li>Bidding Rules</li>
            <li>Buyer/Seller Agreements</li>
          </ul>
        </div>

        <div className="footer-group">
          <h4>Company & Community</h4>
          <ul>
            <li>About Us</li>
            <li>Careers</li>
            <li>Press/News</li>
            <li>Blog</li>
            <li>Follow Us on Social Media</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 Elite Auctions. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
