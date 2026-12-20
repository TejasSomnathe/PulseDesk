// Shows a monitor's status, controls, uptime, and response chart.
// Recharts renders server aggregation for 24h, 7d, and 30d ranges.

import React, { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import StatusBadge from "../components/StatusBadge";
import { Loader, ErrorMessage } from "../components/Feedback";

const ResponseTimeChart = lazy(() => import("../components/ResponseTimeChart"));

export default function ServiceDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [service, setService] = useState(null);
  const [stats, setStats] = useState(null);
  const [range, setRange] = useState("24h");
  const [error, setError] = useState("");
  const [chartVisible, setChartVisible] = useState(false);
  const chartRef = useRef(null);
  const load = useCallback(async () => {
    try {
      const [serviceResponse, statsResponse] = await Promise.all([
        api.get(`/services/${id}`),
        api.get(`/services/${id}/stats?range=${range}`),
      ]);
      setService(serviceResponse.data.data);
      setStats(statsResponse.data.data);
    } catch (err) { setError(err.response?.data?.error?.message || "Could not load service"); }
  }, [id, range]);
  useEffect(() => { load(); }, [load]);
  useEffect(() => {
    const element = chartRef.current;
    if (!element || chartVisible) return;
    if (!("IntersectionObserver" in window)) {
      setChartVisible(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setChartVisible(true);
        observer.disconnect();
      }
    }, { rootMargin: "160px" });
    observer.observe(element);
    return () => observer.disconnect();
  }, [chartVisible, service]);

  async function runAction(action) {
    try {
      if (action === "check") await api.post(`/services/${id}/check-now`);
      if (action === "pause") await api.patch(`/services/${id}`, { isPaused: true });
      if (action === "resume") await api.patch(`/services/${id}`, { isPaused: false });
      await load();
    } catch (err) { setError(err.response?.data?.error?.message || "Action failed"); }
  }

  async function remove() {
    if (!window.confirm("Delete this service and all its history?")) return;
    await api.delete(`/services/${id}`);
    navigate("/dashboard");
  }

  if (!service || !stats) return <Loader />;
  return (
    <main className="page">
      <ErrorMessage message={error} />
      <div className="page-heading"><div><StatusBadge status={service.currentStatus} /><h1>{service.name}</h1></div><button className="danger" onClick={remove}>Delete</button></div>
      <div className="card-actions controls"><button onClick={() => runAction("check")}>Check now</button><button className="secondary" onClick={() => runAction(service.isPaused ? "resume" : "pause")}>{service.isPaused ? "Resume" : "Pause"}</button></div>
      <section className="summary-grid">
        <div className="tile"><strong>{stats.uptimePercent}%</strong><span>Uptime</span></div>
        <div className="tile"><strong>{stats.averageResponseTimeMs} ms</strong><span>Average response</span></div>
        <div className="tile"><strong>{stats.totalChecks}</strong><span>Checks</span></div>
      </section>
      <section className="card chart-card">
        <div className="chart-heading"><h2>Response time</h2><select value={range} onChange={(e) => setRange(e.target.value)}><option value="24h">24 hours</option><option value="7d">7 days</option><option value="30d">30 days</option></select></div>
        <div className="chart" ref={chartRef}>
          {chartVisible ? (
            <Suspense fallback={<div className="chart-placeholder">Loading chart...</div>}>
              <ResponseTimeChart data={stats.chart} />
            </Suspense>
          ) : <div className="chart-placeholder">Chart loads when visible</div>}
        </div>
      </section>
    </main>
  );
}
