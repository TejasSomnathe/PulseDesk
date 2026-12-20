// Shows shared loading and error states.
// Data pages use these components to keep UI behavior consistent.

import React from "react";

export function Loader() {
  return <div className="loader" role="status">Loading...</div>;
}

export function ErrorMessage({ message }) {
  return message ? <div className="error-message" role="alert">{message}</div> : null;
}
