// Lists incidents and provides open/resolved filtering.
// Clicking an incident opens its timeline and note controls.

import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../services/api";
import StatusBadge from "../components/StatusBadge";
import { Loader, ErrorMessage } from "../components/Feedback";

export function IncidentsPage() {
  const [filter, setFilter] = useState("all");
  const [incidents, setIncidents] = useState([]);
  const [error, setError] = useState("");
  useEffect(() => {
    api.get(`/incidents?status=${filter}`).then((result) => setIncidents(result.data.data)).catch((err) => setError(err.response?.data?.error?.message || "Could not load incidents"));
  }, [filter]);
  return (
    <main className="page"><div className="page-heading"><h1>Incidents</h1></div><ErrorMessage message={error} />
      <div className="tabs">{["all", "open", "resolved"].map((value) => <button key={value} className={filter === value ? "active" : "secondary"} onClick={() => setFilter(value)}>{value}</button>)}</div>
      <section className="incident-list">{incidents.map((incident) => <Link className="card incident-row" key={incident._id} to={`/incidents/${incident._id}`}><StatusBadge status={incident.status} /><div><h2>{incident.title}</h2><p>{incident.service?.name}</p></div></Link>)}</section>
    </main>
  );
}

export function IncidentDetailPage() {
  const { id } = useParams();
  const [incident, setIncident] = useState(null);
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  async function load() { try { setIncident((await api.get(`/incidents/${id}`)).data.data); } catch (err) { setError(err.response?.data?.error?.message || "Could not load incident"); } }
  useEffect(() => { load(); }, [id]);
  async function addNote(event) { event.preventDefault(); await api.post(`/incidents/${id}/notes`, { message: note }); setNote(""); await load(); }
  async function resolve() { await api.post(`/incidents/${id}/resolve`); await load(); }
  if (!incident) return <Loader />;
  return (
    <main className="page"><ErrorMessage message={error} /><div className="page-heading"><div><StatusBadge status={incident.status} /><h1>{incident.title}</h1></div>{incident.status === "open" && <button onClick={resolve}>Resolve manually</button>}</div>
      <section className="card timeline"><h2>Timeline</h2><p>Started {new Date(incident.startedAt).toLocaleString()}</p>{incident.resolvedAt && <p>Resolved {new Date(incident.resolvedAt).toLocaleString()} ({incident.resolution})</p>}{incident.notes?.map((item) => <p key={item._id}>{item.message}</p>)}</section>
      {incident.status === "open" && <form className="card note-form" onSubmit={addNote}><input value={note} placeholder="Add incident note" onChange={(e) => setNote(e.target.value)} /><button>Add note</button></form>}
    </main>
  );
}
