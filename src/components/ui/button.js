import React from "react";

export default function Button({ children, className = "", ...props }) {
  return (
    <button
      className={[
        "inline-flex items-center justify-center rounded-2xl px-4 py-2 font-medium",
        "bg-white/10 text-white hover:bg-white/20 border border-white/10 transition",
        className,
      ].join(" ")}
      {...props}
    >
      {children}
    </button>
  );
}
