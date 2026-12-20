// Renders login and registration forms.
// AuthContext owns requests and stores the returned session.

import React, { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { ErrorMessage } from "../components/Feedback";

export function LoginPage() {
  const { user, login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  if (user) return <Navigate to="/dashboard" replace />;
  async function submit(event) {
    event.preventDefault();
    setError("");
    try { await login(form); } catch (err) { setError(err.response?.data?.error?.message || "Login failed"); }
  }
  return (
    <main className="auth-page">
      <form className="card auth-form" onSubmit={submit}>
        <h1>Sign in</h1>
        <ErrorMessage message={error} />
        <input type="email" placeholder="Email" value={form.email} required onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input type="password" placeholder="Password" value={form.password} required onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <button type="submit">Login</button>
        <p>No account? <Link to="/register">Register</Link></p>
      </form>
    </main>
  );
}

export function RegisterPage() {
  const { user, register } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  if (user) return <Navigate to="/dashboard" replace />;
  async function submit(event) {
    event.preventDefault();
    setError("");
    try { await register(form); } catch (err) { setError(err.response?.data?.error?.message || "Registration failed"); }
  }
  return (
    <main className="auth-page">
      <form className="card auth-form" onSubmit={submit}>
        <h1>Create account</h1>
        <ErrorMessage message={error} />
        <input placeholder="Name" value={form.name} required onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input type="email" placeholder="Email" value={form.email} required onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input type="password" placeholder="Password" minLength="8" value={form.password} required onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <button type="submit">Register</button>
        <p>Already registered? <Link to="/login">Login</Link></p>
      </form>
    </main>
  );
}
