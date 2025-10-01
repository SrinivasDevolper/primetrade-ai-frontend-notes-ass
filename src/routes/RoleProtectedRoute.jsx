import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import Cookies from "js-cookie";
import axios from "axios";

const RoleProtectedRoute = ({ children, allowedRoles }) => {
  const token = Cookies.get("token");
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const res = await axios.get(
          "https://primetrade-ai-notes-ass.onrender.com/api/me",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setRole(res.data.user?.role);
      } catch (err) {
        console.error("Error fetching user profile:", err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [token]);

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (loading) {
    return <div>Loading...</div>; // you can style this
  }

  if (!allowedRoles.includes(role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};

export default RoleProtectedRoute;
