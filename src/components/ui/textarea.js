import React from "react";

export default function Textarea({ className = "", ...props }) {
  return (
    <textarea
      rows={4}
      className={[
        "w-full rounded-xl border bg-transparent px-3 py-2 outline-none",
        "border-white/10 text-white placeholder:text-white/50",
        "focus:border-white/30",
        className,
      ].join(" ")}
      {...props}
    />
  );
}
