"use client";
import { useEffect, useState } from "react";
import ContactRow from "./ContactRow";

export default function AdminContactPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    try {
      const res = await fetch("/api/contact", { cache: "no-store" });
      const json = await res.json();
      setItems(Array.isArray(json?.data) ? json.data : []);
    } catch {
      setItems([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  function onDeleted(id) {
    setItems((prev) => prev.filter((x) => x._id !== id));
  }

  return (
    <main className="p-4 grid gap-6">
      <section className="bg-white border rounded-xl p-4 shadow-sm">
        <h2 className="font-semibold mb-3">Contact Messages</h2>
        {loading ? (
          <p>Loading...</p>
        ) : items.length === 0 ? (
          <p>No messages yet.</p>
        ) : (
          <table className="w-full border">
            <thead className="bg-gray-100">
              <tr>
                <th className="border px-2 py-1 text-left">Name</th>
                <th className="border px-2 py-1 text-left">Email</th>
                <th className="border px-2 py-1 text-left">Phone</th>
                <th className="border px-2 py-1 text-left">Message</th>
                <th className="border px-2 py-1 text-left">Date</th>
                <th className="border px-2 py-1"></th>
              </tr>
            </thead>
            <tbody>
              {items.map((m) => (
                <ContactRow key={m._id} m={m} onDeleted={onDeleted} />
              ))}
            </tbody>
          </table>
        )}
      </section>
    </main>
  );
}
