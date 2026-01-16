import React from "react";

export default function Select({
  value,
  onChange,
  options = [],
  className = "",
  popoverClassName = "",
}) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={[
          "appearance-none w-full rounded-xl border px-3 py-2 pr-8",
          "bg-transparent border-white/10 text-white focus:border-white/30",
          className,
        ].join(" ")}
      >
        {options.map((opt) => (
          <option
            key={opt.value}
            value={opt.value}
            className={["bg-[#0B0F16] text-white", popoverClassName].join(" ")}
          >
            {opt.label}
          </option>
        ))}
      </select>
      <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-white/70">
        ▼
      </span>
    </div>
  );
}
