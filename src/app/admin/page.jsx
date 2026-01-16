import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

function getCount(payload) {
  if (!payload) return 0;
  if (Array.isArray(payload)) return payload.length;
  if (typeof payload.count === "number") return payload.count;
  if (Array.isArray(payload.data)) return payload.data.length;
  return 0;
}

async function getCounts(base = "", token = "") {
  const headers = token ? { Authorization: `Bearer ${token}` } : undefined;
  const opts = { cache: "no-store", headers };

  const urls = {
    users:    `${base}/api/users`,
    services: `${base}/api/services`,
    contacts: `${base}/api/contact`,
    products: `${base}/api/products`,
  };

  const [uRes, sRes, cRes, pRes] = await Promise.all([
    fetch(urls.users, opts).catch(() => null),
    fetch(urls.services, opts).catch(() => null),   // ✅ token + no-store
    fetch(urls.contacts, opts).catch(() => null),   // ✅ token + no-store
    fetch(urls.products, opts).catch(() => null),   // ✅ token + no-store
  ]);

  const [u, s, c, p] = await Promise.all([
    uRes?.ok ? uRes.json() : null,
    sRes?.ok ? sRes.json() : null,
    cRes?.ok ? cRes.json() : null,
    pRes?.ok ? pRes.json() : null,
  ]);

  return {
    users: getCount(u),
    services: getCount(s),
    contacts: getCount(c),
    products: getCount(p),
  };
}

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const cookieStore = await cookies(); // ✅ Next 15: await required
  const token =
    cookieStore.get("admin_token")?.value ||
    cookieStore.get("token")?.value ||
    cookieStore.get("auth")?.value;

  if (!token) redirect("/login");

  // ✅ absolute fallback so server fetch never breaks
  const base = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

  const { users, services, contacts, products } = await getCounts(base, token);

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <header className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">Overview • live stats • quick actions</p>
        </header>

        {/* Stats */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <Card title="Users" value={users} href="/admin/users" />
          <Card title="Services" value={services} href="/admin/services" />
          <Card title="Contacts" value={contacts} href="/admin/dashboard?tab=contacts" />
          <Card title="Products" value={products} href="/products" /> {/* public page; change to /admin/products if you want */}
        </section>

        {/* Quick links */}
        <section className="mt-10">
          <h2 className="text-lg font-semibold mb-3">Quick Actions</h2>
          <div className="flex flex-wrap gap-3">
            <QuickLink href="/admin/services" label="Manage Services" />
            <QuickLink href="/admin/users" label="Manage Users" />
            <QuickLink href="/admin/products" label="Manage Products" /> {/* ✅ added */}
            <QuickLink href="/contact" label="View Contact Form" />
            <QuickLink href="/admin/dashboard" label="Open Dashboard" />
          </div>
        </section>
      </div>
    </main>
  );
}

function Card({ title, value, href }) {
  const body = (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm hover:shadow transition">
      <p className="text-sm text-gray-500">{title}</p>
      <p className="mt-2 text-3xl font-bold">{Number(value || 0)}</p>
    </div>
  );
  return href ? <Link href={href}>{body}</Link> : body;
}

function QuickLink({ href, label }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-medium shadow-sm hover:shadow"
    >
      {label}
    </Link>
  );
}
