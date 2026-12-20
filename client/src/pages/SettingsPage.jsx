// Allows configuring the public status page.
// It updates account settings and copies the public link.

import React, { useEffect, useState } from "react";
import api from "../services/api";
import { ErrorMessage } from "../components/Feedback";
import { useAuth } from "../context/AuthContext";

export default function SettingsPage() {
  const { user } = useAuth();
  const [enabled, setEnabled] = useState(false);
  const [title, setTitle] = useState("PulseDesk Status");
  const [error, setError] = useState("");
  useEffect(() => { setEnabled(Boolean(user?.statusPageEnabled)); setTitle(user?.statusPageTitle || "PulseDesk Status"); }, [user]);
  async function save(event) {
    event.preventDefault();
    try {
      const result = await api.patch("/auth/me", { statusPageEnabled: enabled, statusPageTitle: title });
      localStorage.setItem("pulsedesk_user", JSON.stringify(result.data.data.user));
      window.location.reload();
    } catch (err) { setError(err.response?.data?.error?.message || "Could not save settings"); }
  }
  const link = `${window.location.origin}/status/${user?.id}`;
  return (
    <main className="page"><h1>Settings</h1><ErrorMessage message={error} />
      <form className="card settings-form" onSubmit={save}><label><input type="checkbox" checked={enabled} onChange={(e) => setEnabled(e.target.checked)} /> Enable public status page</label><label>Status page title<input value={title} onChange={(e) => setTitle(e.target.value)} /></label><button type="submit">Save</button></form>
      {enabled && <button className="secondary" onClick={() => navigator.clipboard.writeText(link)}>Copy public link</button>}
    </main>
  );
}
