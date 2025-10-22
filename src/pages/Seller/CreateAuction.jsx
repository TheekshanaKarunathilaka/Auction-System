import React, { useState } from "react";
import "./CreateAuction.css";

const CreateAuction = ({ goBack }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [images, setImages] = useState([]);
  const [startingBid, setStartingBid] = useState("");
  const [bidIncrement, setBidIncrement] = useState("");
  const [endDate, setEndDate] = useState("");

  const handleImageChange = (e) => {
    setImages([...e.target.files]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !description || !startingBid || !bidIncrement || !endDate) {
      alert("Please fill all fields");
      return;
    }
    alert("Auction created successfully!");
    setTitle(""); setDescription(""); setImages([]); setStartingBid(""); setBidIncrement(""); setEndDate("");
  };

  return (
    <div className="create-auction-container">
      <button onClick={goBack} className="back-btn">← Back to Dashboard</button>
      <h2>Create Auction</h2>
      <form onSubmit={handleSubmit} className="create-auction-form">
        <label>Title</label>
        <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} />

        <label>Description</label>
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} />

        <label>Images</label>
        <input type="file" multiple onChange={handleImageChange} />

        <label>Starting Bid ($)</label>
        <input type="number" value={startingBid} onChange={(e) => setStartingBid(e.target.value)} />

        <label>Bid Increment ($)</label>
        <input type="number" value={bidIncrement} onChange={(e) => setBidIncrement(e.target.value)} />

        <label>Auction End Date/Time</label>
        <input type="datetime-local" value={endDate} onChange={(e) => setEndDate(e.target.value)} />

        <button type="submit">Create Auction</button>
      </form>
    </div>
  );
};

export default CreateAuction;
