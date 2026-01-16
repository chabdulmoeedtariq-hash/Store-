import React from "react";

export default function Badge({ children, className = "" }) {
  return (
    <span
      className={[
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold",
        "bg-white/10 text-white",
        className,
      ].join(" ")}
    >
      {children}
    </span>
  );
}
