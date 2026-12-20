// Displays a compact service or incident status label.
// Dashboard cards and detail views use the same visual semantics.

import React from "react";

export default function StatusBadge({ status }) {
  return <span className={`status-badge ${status || "unknown"}`}>{status || "unknown"}</span>;
}
