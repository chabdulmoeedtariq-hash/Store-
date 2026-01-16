import React from "react";

export default function Label({ children, htmlFor, className = "" }) {
  return (
    <label
      htmlFor={htmlFor}
      className={["text-sm text-white/80", className].join(" ")}
    >
      {children}
    </label>
  );
}
