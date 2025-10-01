import React, { useState } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";
import Backend_Url from "../utils/api";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const res = await axios.post(`${Backend_Url}/login`, formData);

      if (res.data.token) {
        // Save token in cookie (1 day expiry)
        Cookies.set("token", res.data.token, { expires: 1 });

        setMessage("Login successful! Redirecting to home...");
        setLoading(false);

        // Redirect after 5s
        setTimeout(() => {
          navigate("/");
        }, 5000);
      }
    } catch (err) {
      setLoading(false);
      setMessage(err.response?.data?.message || "Login failed. Try again.");
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Login</h2>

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

        <button type="submit" disabled={loading}>
          {loading ? "Loading..." : "Log In"}
        </button>

        {message && <p className="login-message">{message}</p>}
      </form>
    </div>
  );
};

export default Login;
