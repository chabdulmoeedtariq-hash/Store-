"use client";
import { useState, useTransition } from "react";

export default function AddForm() {
  const [title, setTitle] = useState("");
  const [badge, setBadge] = useState("");
  const [description, setDescription] = useState("");
  const [isPending, startTransition] = useTransition();

  async function onSubmit(e) {
    e.preventDefault();
    await fetch("/api/services", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description, badge }),
    });
    startTransition(() => location.reload());
  }

  async function seed() {
    await fetch("/api/services/seed", { method: "POST" });
    location.reload();
  }

  return (
    <form onSubmit={onSubmit} className="bg-white border rounded-xl p-4 shadow-sm grid gap-3 max-w-2xl">
      <h2 className="font-semibold">Add Service</h2>
      <input className="border rounded px-3 py-2" placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} required />
      <input className="border rounded px-3 py-2" placeholder="Badge (optional)" value={badge} onChange={e=>setBadge(e.target.value)} />
      <textarea className="border rounded px-3 py-2" placeholder="Description" value={description} onChange={e=>setDescription(e.target.value)} required />
      <div className="flex gap-2">
        <button className="bg-black text-white rounded px-4 py-2 disabled:opacity-50" disabled={isPending}>
          {isPending ? "Saving..." : "Add Service"}
        </button>
        <button type="button" className="border rounded px-4 py-2" onClick={seed}>
          Seed 4 default services
        </button>
      </div>
    </form>
  );
}
