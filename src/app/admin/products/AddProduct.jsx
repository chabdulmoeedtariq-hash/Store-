"use client";
import { useState, useTransition } from "react";

const CATS = ["Meat", "Fish", "Poultry", "Special Cuts"];

export default function AddProduct() {
  const [name, setName] = useState("");
  const [category, setCategory] = useState(CATS[0]);
  const [price, setPrice] = useState("");
  const [unit, setUnit] = useState("kg");
  const [badge, setBadge] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [msg, setMsg] = useState(null);
  const [isPending, startTransition] = useTransition();

  async function onSubmit(e) {
    e.preventDefault();
    setMsg(null);

    const payload = {
      name: name.trim(),
      category,
      unit: unit.trim(),
      badge: badge.trim() || undefined,
      description: description.trim() || undefined,
      image: image.trim() || undefined,
      ...(price !== "" ? { price: Number(price) } : {}),
    };

    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json?.ok === false) throw new Error(json?.detail || json?.message || `Failed (${res.status})`);

      setMsg("✅ Product added.");
      setName(""); setCategory(CATS[0]); setPrice(""); setUnit("kg");
      setBadge(""); setDescription(""); setImage("");

      startTransition(() => location.reload());
    } catch (err) {
      setMsg(`❌ ${err.message}`);
    }
  }

  async function seed() {
    setMsg(null);
    try {
      const res = await fetch("/api/products/seed", { method: "POST" });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json?.ok === false) throw new Error(json?.detail || json?.message || `Failed (${res.status})`);
      setMsg(`✅ Seeded ${json?.count ?? ""} products.`);
      location.reload();
    } catch (err) {
      setMsg(`❌ ${err.message}`);
    }
  }

  return (
    <form onSubmit={onSubmit} className="bg-white border rounded-xl p-4 shadow-sm grid gap-3 max-w-3xl">
      <h2 className="font-semibold">Add Product</h2>

      <div className="grid sm:grid-cols-2 gap-3">
        <input className="border rounded px-3 py-2" placeholder="Name" value={name} onChange={e=>setName(e.target.value)} required />
        <select className="border rounded px-3 py-2" value={category} onChange={e=>setCategory(e.target.value)}>
          {CATS.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <input className="border rounded px-3 py-2" placeholder="Price (optional)" type="number" min="0" step="0.01" value={price} onChange={e=>setPrice(e.target.value)} />
        <input className="border rounded px-3 py-2" placeholder="Unit (e.g., kg, piece)" value={unit} onChange={e=>setUnit(e.target.value)} />
        <input className="border rounded px-3 py-2" placeholder="Badge (optional)" value={badge} onChange={e=>setBadge(e.target.value)} />
        <input className="border rounded px-3 py-2" placeholder="Image URL (optional)" value={image} onChange={e=>setImage(e.target.value)} />
      </div>

      <textarea className="border rounded px-3 py-2" placeholder="Description (optional)" value={description} onChange={e=>setDescription(e.target.value)} />

      {msg && <p className="text-sm">{msg}</p>}

      <div className="flex gap-2">
        <button className="bg-black text-white rounded px-4 py-2 disabled:opacity-50" disabled={isPending}>
          {isPending ? "Saving..." : "Add Product"}
        </button>
        <button type="button" className="border rounded px-4 py-2" onClick={seed}>Seed sample products</button>
      </div>
    </form>
  );
}
