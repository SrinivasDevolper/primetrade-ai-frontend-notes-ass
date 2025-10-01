import React, { useEffect, useState } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";

const Notes = () => {
  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState({ title: "", content: "" });
  const [user, setUser] = useState({
    username: "Guest",
    email: "guest@email.com",
  });
  const [hover, setHover] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [form, setForm] = useState({ title: "", content: "" });
  const [loading, setLoading] = useState(false);
  const token = Cookies.get("token");
  const navigate = useNavigate();
  // Fetch user
  const fetchUser = async () => {
    try {
      const res = await axios.get(
        "https://primetrade-ai-notes-ass.onrender.com/api/me",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      console.log(res, "res");
      setUser(res.data.user);
    } catch (err) {
      console.error("Error fetching user profile:", err.message);
    }
  };

  // Fetch notes
  const fetchNotes = async () => {
    try {
      const res = await axios.get(
        "https://primetrade-ai-notes-ass.onrender.com/api/get",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setNotes(res.data.notes || []);
    } catch (err) {
      console.error("Error fetching notes:", err.message);
    }
  };

  useEffect(() => {
    fetchUser();
    fetchNotes();
  }, []);

  // Add new note
  const handleAddNote = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        "https://primetrade-ai-notes-ass.onrender.com/api/create",
        newNote,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setNewNote({ title: "", content: "" });
      fetchNotes();
    } catch (err) {
      console.error("Error creating note:", err.message);
    }
  };

  // Delete note
  const handleDelete = async (id) => {
    try {
      await axios.delete(
        `https://primetrade-ai-notes-ass.onrender.com/api/delete/${id}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      fetchNotes();
    } catch (err) {
      console.error("Error deleting note:", err.message);
    }
  };

  // Start editing
  const handleEdit = (note) => {
    setEditingNote(note._id);
    setForm({ title: note.title, content: note.content });
  };

  // Update note
  const handleUpdate = async (id) => {
    setLoading(true);
    try {
      const { data } = await axios.put(
        `https://primetrade-ai-notes-ass.onrender.com/api/update/${id}`,
        form,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert(data.message);

      setNotes((prev) =>
        prev.map((n) => (n._id === id ? { ...n, ...form } : n))
      );

      setEditingNote(null);
      setForm({ title: "", content: "" });
    } catch (err) {
      console.error("Error updating note:", err);
      alert(err.response?.data?.message || "Failed to update note");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    Cookies.remove("token");
    navigate("/login");
  };

  return (
    <div className="notes-container">
      {/* Header */}
      <header className="notes-header">
        <h1>My Notes</h1>
        {user?.role === "admin" && (
          <h2
            style={{
              fontSize: "16px",
              color: "#007BFF",
              border: "1px solid #007BFF",
              padding: "4px",
              borderRadius: "3px",
              cursor: "pointer",
            }}
            onClick={() => {
              navigate("/admin");
            }}
          >
            Admin Dashboard
          </h2>
        )}
        <div
          className="user-avatar"
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
        >
          {user.username?.charAt(0).toUpperCase()}
          {hover && (
            <div className="user-details">
              <p>
                <strong>{user.username}</strong>
              </p>
              <p>{user.email}</p>
            </div>
          )}
        </div>
        <button className="logout" onClick={handleLogout}>
          Logout
        </button>
      </header>

      {/* Add Note Form */}
      <form className="note-form" onSubmit={handleAddNote}>
        <input
          type="text"
          placeholder="Note Title"
          value={newNote.title}
          onChange={(e) => setNewNote({ ...newNote, title: e.target.value })}
          required
        />
        <textarea
          placeholder="Note Content"
          value={newNote.content}
          onChange={(e) => setNewNote({ ...newNote, content: e.target.value })}
          required
        />
        <button type="submit">Add Note</button>
      </form>

      {/* Notes List */}
      <div className="notes-list">
        {notes.length === 0 ? (
          <p className="no-notes">No notes available. Start adding one!</p>
        ) : (
          notes.map((note) => (
            <div key={note._id} className="note-card">
              {editingNote === note._id ? (
                <div className="edit-form">
                  <input
                    type="text"
                    value={form.title}
                    onChange={(e) =>
                      setForm({ ...form, title: e.target.value })
                    }
                  />
                  <textarea
                    value={form.content}
                    onChange={(e) =>
                      setForm({ ...form, content: e.target.value })
                    }
                  />
                  <div className="note-actions">
                    <button onClick={() => handleUpdate(note._id)}>
                      {loading ? "Updating..." : "Update"}
                    </button>
                    <button
                      className="cancel-btn"
                      onClick={() => setEditingNote(null)}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <h3>{note.title}</h3>
                  <p>{note.content}</p>
                  <div className="note-actions">
                    <button onClick={() => handleEdit(note)}>Edit</button>
                    <button onClick={() => handleDelete(note._id)}>
                      Delete
                    </button>
                  </div>
                </>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Notes;
