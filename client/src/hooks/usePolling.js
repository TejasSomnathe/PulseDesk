// Refreshes a callback on an interval and cleans it up on unmount.
// Dashboard and public status pages use it for near-real-time updates.

import { useEffect } from "react";

export default function usePolling(callback, intervalMs = 15000) {
  useEffect(() => {
    callback();
    const timer = window.setInterval(callback, intervalMs);
    return () => window.clearInterval(timer);
  }, [callback, intervalMs]);
}
