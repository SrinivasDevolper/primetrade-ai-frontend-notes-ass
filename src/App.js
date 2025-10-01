import { BrowserRouter, Routes, Route } from "react-router-dom";
import Signup from "./pages/Singup";
import Login from "./pages/Login";
import Notes from "./pages/Notes";
import AdminUserControl from "./pages/AdminUserControl";
import Unauthorized from "./pages/Unauthorized";
import ProtectedRoute from "./routes/ProtectedRoute";
import RoleProtectedRoute from "./routes/RoleProtectedRoute";
import "./App.css";

const App = () => {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/register" element={<Signup />} />
      <Route path="/login" element={<Login />} />
      <Route path="/unauthorized" element={<Unauthorized />} />

      {/* Protected routes (user + admin) */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Notes />
          </ProtectedRoute>
        }
      />

      {/* Admin-only route */}
      <Route
        path="/admin"
        element={
          <RoleProtectedRoute allowedRoles={["admin"]}>
            <AdminUserControl />
          </RoleProtectedRoute>
        }
      />
    </Routes>
  );
};

export default App;
