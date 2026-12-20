// Displays service summary tiles and monitor cards.
// It owns service-list loading and the add/edit modal state.

import React, { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import usePolling from "../hooks/usePolling";
import StatusBadge from "../components/StatusBadge";
import { Loader, ErrorMessage } from "../components/Feedback";

const emptyForm = { name: "", url: "", method: "GET", intervalSeconds: 60, timeoutMs: 10000, expectedStatus: 200 };

export default function DashboardPage() {
  const [services, setServices] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    try { setServices((await api.get("/services")).data.data); }
    catch (err) { setError(err.response?.data?.error?.message || "Could not load services"); }
    finally { setLoading(false); }
  }, []);
  usePolling(load);

  async function save(event) {
    event.preventDefault();
    setError("");
    setSaving(true);
    try {
      if (editing) await api.patch(`/services/${editing}`, form);
      else await api.post("/services", form);
      setShowForm(false); setEditing(null); setForm(emptyForm); await load();
    } catch (err) {
      const responseError = err.response?.data?.error;
      setError(responseError?.details?.[0]?.message || responseError?.message || "Could not save service");
    } finally {
      setSaving(false);
    }
  }

  function edit(service) {
    setError("");
    setEditing(service._id);
    setForm({ name: service.name, url: service.url, method: service.method, intervalSeconds: service.intervalSeconds, timeoutMs: service.timeoutMs, expectedStatus: service.expectedStatus });
    setShowForm(true);
  }

  if (loading) return <Loader />;
  const up = services.filter((item) => item.currentStatus === "up").length;
  return (
    <main className="page">
      <div className="page-heading"><h1>Dashboard</h1><button onClick={() => { setError(""); setEditing(null); setForm(emptyForm); setShowForm(true); }}>Add service</button></div>
      {!showForm && <ErrorMessage message={error} />}
      <section className="summary-grid">
        <div className="tile"><strong>{services.length}</strong><span>Total</span></div>
        <div className="tile"><strong>{up}</strong><span>Up</span></div>
        <div className="tile"><strong>{services.length - up}</strong><span>Down or unknown</span></div>
      </section>
      <section className="service-grid">
        {services.map((service) => (
          <article className="card service-card" key={service._id}>
            <div><StatusBadge status={service.currentStatus} /><h2>{service.name}</h2></div>
            <p>{service.url}</p>
            <div className="card-actions"><Link to={`/services/${service._id}`}>View</Link><button className="secondary" onClick={() => edit(service)}>Edit</button></div>
          </article>
        ))}
      </section>
      {showForm && (
        <div className="modal-backdrop" role="dialog">
          <form className="card modal" onSubmit={save}>
            <h2>{editing ? "Edit service" : "Add service"}</h2>
            <ErrorMessage message={error} />
            <input placeholder="Name" value={form.name} required onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <label className="field-label">Public URL
              <input type="url" placeholder="https://example.com" value={form.url} required onChange={(e) => setForm({ ...form, url: e.target.value })} />
              <small>Include https://. Localhost and private-network addresses cannot be monitored.</small>
            </label>
            <div className="form-row"><select value={form.method} onChange={(e) => setForm({ ...form, method: e.target.value })}><option>GET</option><option>POST</option><option>HEAD</option></select><input type="number" min="30" value={form.intervalSeconds} onChange={(e) => setForm({ ...form, intervalSeconds: Number(e.target.value) })} /></div>
            <div className="form-row"><input type="number" min="1000" value={form.timeoutMs} onChange={(e) => setForm({ ...form, timeoutMs: Number(e.target.value) })} /><input type="number" min="100" max="599" value={form.expectedStatus} onChange={(e) => setForm({ ...form, expectedStatus: Number(e.target.value) })} /></div>
            <div className="card-actions"><button type="button" className="secondary" onClick={() => setShowForm(false)}>Cancel</button><button type="submit" disabled={saving}>{saving ? "Saving..." : "Save"}</button></div>
          </form>
        </div>
      )}
    </main>
  );
}
