"use client";
import { useEffect, useState } from "react";
import AddProduct from "./AddProduct";
import ProductRow from "./ProductRow";

export default function AdminProductsPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    try {
      const res = await fetch("/api/products", { cache: "no-store" });
      const json = await res.json();
      setItems(Array.isArray(json?.data) ? json.data : []);
    } catch (e) {
      console.error(e);
      setItems([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  function onDeleted(id) {
    setItems((prev) => prev.filter((x) => x._id !== id));
  }

  return (
    <main className="p-4 grid gap-6">
      <AddProduct />
      <section className="bg-white border rounded-xl p-4 shadow-sm">
        <h2 className="font-semibold mb-3">Products</h2>
        {loading ? (
          <p>Loading...</p>
        ) : items.length === 0 ? (
          <p>No products found.</p>
        ) : (
          <table className="w-full border">
            <thead className="bg-gray-100">
              <tr>
                <th className="border px-2 py-1 text-left">Name</th>
                <th className="border px-2 py-1 text-left">Category</th>
                <th className="border px-2 py-1 text-left">Price</th>
                <th className="border px-2 py-1 text-left">Unit</th>
                <th className="border px-2 py-1 text-left">Badge</th>
                <th className="border px-2 py-1"></th>
              </tr>
            </thead>
            <tbody>
              {items.map((p) => (
                <ProductRow key={p._id} p={p} onDeleted={onDeleted} />
              ))}
            </tbody>
          </table>
        )}
      </section>
    </main>
  );
}
