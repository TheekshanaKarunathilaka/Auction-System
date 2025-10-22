import React, { useEffect, useState } from "react";
import "./ManageUsers.css";

const ManageUsers = ({ goBack }) => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    // Mock API call for users
    setUsers([
      { id: 1, name: "Alice", role: "Buyer", status: "active" },
      { id: 2, name: "Bob", role: "Seller", status: "blocked" },
      { id: 3, name: "Charlie", role: "Buyer", status: "active" },
    ]);
  }, []);

  const toggleStatus = (id) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id ? { ...u, status: u.status === "active" ? "blocked" : "active" } : u
      )
    );
  };

  return (
    <div className="manage-users-container">
      <button onClick={goBack} className="back-btn">← Back to Dashboard</button>
      <h2>Manage Users</h2>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Role</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.role}</td>
              <td>{user.status}</td>
              <td>
                <button onClick={() => toggleStatus(user.id)}>
                  {user.status === "active" ? "Block" : "Unblock"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ManageUsers;
