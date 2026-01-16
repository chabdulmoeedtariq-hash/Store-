import React from "react";

export default function Modal({ open, onClose, children }) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center"
      role="dialog"
      aria-modal="true"
    >
      <div
        className="absolute inset-0 bg-black/60"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-[101] w-full max-w-md rounded-2xl border border-white/10 bg-[#0B0F16] p-5 shadow-xl">
        {children}
      </div>
    </div>
  );
}
