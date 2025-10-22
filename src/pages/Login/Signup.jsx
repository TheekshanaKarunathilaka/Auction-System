import React, { useState } from "react";

const SignUp = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    if (!formData.email.includes("@")) {
      setError("Please enter a valid email address!");
      return;
    }

    setError("");
    alert("Signup successful!");
  };

  // --- Inline CSS Styles for Desktop ---
  const styles = {
    page: {
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "linear-gradient(to bottom right, #dbeafe, #bfdbfe)",
      fontFamily: "Segoe UI, sans-serif",
    },
    formBox: {
      width: "450px",
      backgroundColor: "#ffffff",
      padding: "40px",
      borderRadius: "16px",
      boxShadow: "0px 8px 20px rgba(0,0,0,0.1)",
    },
    heading: {
      textAlign: "center",
      color: "#1e40af",
      fontSize: "28px",
      marginBottom: "25px",
      fontWeight: "600",
    },
    input: {
      width: "100%",
      padding: "12px 14px",
      marginBottom: "18px",
      border: "1px solid #ccc",
      borderRadius: "8px",
      fontSize: "15px",
      outline: "none",
    },
    button: {
      width: "100%",
      backgroundColor: "#2563eb",
      color: "white",
      border: "none",
      padding: "14px",
      fontSize: "16px",
      fontWeight: "600",
      borderRadius: "8px",
      cursor: "pointer",
      marginTop: "10px",
    },
    buttonHover: {
      backgroundColor: "#1d4ed8",
    },
    error: {
      color: "red",
      backgroundColor: "#fee2e2",
      padding: "8px",
      borderRadius: "6px",
      textAlign: "center",
      fontSize: "13px",
      marginBottom: "15px",
    },
    text: {
      textAlign: "center",
      fontSize: "13px",
      color: "#555",
      marginTop: "15px",
    },
    link: {
      color: "#2563eb",
      textDecoration: "none",
    },
  };

  return (
    <div style={styles.page}>
      <form style={styles.formBox} onSubmit={handleSubmit}>
        <h2 style={styles.heading}>Create Your Account</h2>

        {error && <p style={styles.error}>{error}</p>}

        <input
          type="text"
          name="username"
          placeholder="Username"
          onChange={handleChange}
          style={styles.input}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email Address"
          onChange={handleChange}
          style={styles.input}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          style={styles.input}
          required
        />
        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          onChange={handleChange}
          style={styles.input}
          required
        />

        <button type="submit" style={styles.button}>
          Sign Up
        </button>

        <p style={styles.text}>
          Already have an account?{" "}
          <a href="#" style={styles.link}>
            Log in
          </a>
        </p>
      </form>
    </div>
  );
};

export default SignUp;