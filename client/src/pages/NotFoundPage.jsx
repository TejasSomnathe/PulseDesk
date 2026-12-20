// Renders a simple unmatched-route page.
// App.jsx routes unknown URLs here.

import React from "react";
import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return <main className="page not-found"><h1>Page not found</h1><Link to="/dashboard">Return to dashboard</Link></main>;
}
