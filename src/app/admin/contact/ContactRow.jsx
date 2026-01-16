"use client";

export default function ContactRow({ m, onDeleted }) {
  async function handleDelete() {
    if (!confirm("Delete this message?")) return;
    const res = await fetch(`/api/contact/${m._id}`, { method: "DELETE" });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || json?.ok === false) {
      alert(json?.detail || json?.message || "Delete failed");
      return;
    }
    onDeleted?.(m._id);
  }

  return (
    <tr>
      <td className="border px-2 py-1">{m.name}</td>
      <td className="border px-2 py-1">{m.email || "-"}</td>
      <td className="border px-2 py-1">{m.phone || "-"}</td>
      <td className="border px-2 py-1 max-w-[360px]">
        <span title={m.message} className="line-clamp-2">{m.message}</span>
      </td>
      <td className="border px-2 py-1">{new Date(m.createdAt).toLocaleString()}</td>
      <td className="border px-2 py-1 text-right">
        <button onClick={handleDelete} className="text-red-600 underline">Delete</button>
      </td>
    </tr>
  );
}
