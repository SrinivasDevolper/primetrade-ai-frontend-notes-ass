import React, { useState } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import Backend_Url from "../utils/api.js";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    role: "user", // default role
  });

  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await axios.post(`${Backend_Url}/register`, formData);
      setLoading(true);
      setMessage(
        res?.data?.message || "Signup successful! You can now log in."
      );
      if (res?.status) {
        setLoading(true);
        setTimeout(() => {
          setLoading(false);
          navigate("/login");
        }, 5000);
      }
    } catch (err) {
      setLoading(false);
      setMessage(err.response?.data?.message || "Signup failed. Try again.");
    }
  };

  return (
    <div className="signup-container">
      <form className="signup-form" onSubmit={handleSubmit}>
        <h2>Create Account</h2>

        <input
          type="text"
          name="username"
          placeholder="Full Name"
          value={formData.username}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        {/* <select name="role" value={formData.role} onChange={handleChange}>
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select> */}

        <button disabled={loading} type="submit">
          {loading ? "Loading..." : "Sign Up"}
        </button>

        {message && <p className="signup-message">{message}</p>}
      </form>
    </div>
  );
};

export default Signup;
