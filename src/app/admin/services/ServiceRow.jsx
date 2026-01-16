"use client";
import { useTransition } from "react";

export default function ServiceRow({ item }) {
  const [isPending, startTransition] = useTransition();

  async function onDelete() {
    await fetch(`/api/services/${item._id}`, { method: "DELETE" });
    startTransition(() => location.reload());
  }

  return (
    <div className="bg-white border rounded-xl p-4 shadow flex items-start justify-between">
      <div>
        {item.badge && <div className="text-sm text-gray-500">{item.badge}</div>}
        <div className="font-semibold">{item.title}</div>
        <div className="text-gray-600 text-sm mt-1">{item.description}</div>
      </div>
      <button onClick={onDelete} className="text-red-600 border border-red-200 px-3 py-1 rounded" disabled={isPending}>
        Delete
      </button>
    </div>
  );
}
