"use client";
export default function ProductRow({ p, onDeleted }) {
  async function handleDelete() {
    if (!confirm(`Delete "${p.name}"?`)) return;
    const res = await fetch(`/api/products/${p._id}`, { method: "DELETE" });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || json?.ok === false) {
      alert(json?.detail || json?.message || "Delete failed");
      return;
    }
    onDeleted?.(p._id);
  }

  return (
    <tr>
      <td className="border px-2 py-1">{p.name}</td>
      <td className="border px-2 py-1">{p.category}</td>
      <td className="border px-2 py-1">{p.price ?? "-"}</td>
      <td className="border px-2 py-1">{p.unit}</td>
      <td className="border px-2 py-1">{p.badge ?? "-"}</td>
      <td className="border px-2 py-1 text-right">
        <button onClick={handleDelete} className="text-red-600 underline">Delete</button>
      </td>
    </tr>
  );
}
