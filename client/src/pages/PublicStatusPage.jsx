// Displays a public status page without private account details.
// The API separately guarantees that URLs and owner ids are omitted.

import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import StatusBadge from "../components/StatusBadge";
import { Loader, ErrorMessage } from "../components/Feedback";

export default function PublicStatusPage() {
  const { userId } = useParams();
  const [status, setStatus] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => { api.get(`/public/status/${userId}`).then((result) => setStatus(result.data.data)).catch((err) => setError(err.response?.data?.error?.message || "Status page unavailable")); }, [userId]);
  if (error) return <main className="page"><ErrorMessage message={error} /></main>;
  if (!status) return <Loader />;
  return <main className="page public-status"><h1>{status.title}</h1><section className="service-grid">{status.services.map((service) => <article className="card" key={service.name}><StatusBadge status={service.status} /><h2>{service.name}</h2></article>)}</section>{status.incidents.length > 0 && <section className="card"><h2>Active incidents</h2>{status.incidents.map((incident) => <p key={incident.title}>{incident.title}</p>)}</section>}</main>;
}
