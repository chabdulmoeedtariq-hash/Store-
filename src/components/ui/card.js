import React from "react";

export function Card({ children, className = "" }) {
  return (
    <div
      className={[
        "rounded-2xl border border-white/10 bg-white/5 shadow-sm",
        className,
      ].join(" ")}
    >
      {children}
    </div>
  );
}

export function CardContent({ children, className = "" }) {
  return <div className={["p-4", className].join(" ")}>{children}</div>;
}
