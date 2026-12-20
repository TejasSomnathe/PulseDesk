// Renders navigation and account controls.
// Protected pages share this layout component.

import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  return (
    <nav className="navbar">
      <Link className="brand" to="/dashboard">PulseDesk</Link>
      {user && (
        <div className="nav-links">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/incidents">Incidents</Link>
          <Link to="/settings">Settings</Link>
          <button className="link-button" onClick={logout}>Logout</button>
        </div>
      )}
    </nav>
  );
}
