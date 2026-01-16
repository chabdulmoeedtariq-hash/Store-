import React from "react";

export default function Checkbox({ id, checked, onChange, className = "" }) {
  return (
    <input
      id={id}
      type="checkbox"
      checked={checked}
      onChange={(e) => onChange?.(e.target.checked)}
      className={[
        "h-4 w-4 rounded border border-white/20 bg-transparent",
        "accent-[#8B0000]",
        className,
      ].join(" ")}
    />
  );
}
