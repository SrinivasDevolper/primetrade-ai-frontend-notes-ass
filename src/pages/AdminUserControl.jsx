import React, { useEffect, useState } from "react";
import axios from "axios";
import Cookies from "js-cookie";

const AdminUserControl = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const token = Cookies.get("token");

  // Fetch all users
  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await axios.get(
        "https://primetrade-ai-notes-ass.onrender.com/api/admin/allusers",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setUsers(res.data.users || []);
    } catch (err) {
      console.error("Error fetching users:", err);
      alert(err.response?.data?.message || "Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  // Delete user
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;

    try {
      const res = await axios.delete(
        `https://primetrade-ai-notes-ass.onrender.com/api/admin/delete/${id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert(res.data.message);
      setUsers((prev) => prev.filter((u) => u._id !== id));
    } catch (err) {
      console.error("Error deleting user:", err);
      alert(err.response?.data?.message || "Failed to delete user");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="admin-container">
      <h1>Admin User Management</h1>
      {loading ? (
        <p>Loading users...</p>
      ) : users.length === 0 ? (
        <p>No users found.</p>
      ) : (
        <table className="user-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Username</th>
              <th>Email</th>
              <th>Role</th>
              <th>Joined</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u, idx) => (
              <tr key={u._id}>
                <td>{idx + 1}</td>
                <td>{u.username}</td>
                <td>{u.email}</td>
                <td className={u.role === "admin" ? "role-admin" : "role-user"}>
                  {u.role}
                </td>
                <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                <td>
                  {u.role !== "admin" ? (
                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(u._id)}
                    >
                      Delete
                    </button>
                  ) : (
                    <span className="no-action">Protected</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AdminUserControl;
