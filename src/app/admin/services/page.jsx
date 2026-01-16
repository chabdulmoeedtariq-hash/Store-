import { cookies } from "next/headers";
import AddForm from "./AddForm";
import ServiceRow from "./ServiceRow";

export const dynamic = "force-dynamic";

async function fetchServices(token = "") {
  const base = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
  const headers = token ? { Authorization: `Bearer ${token}` } : undefined;
  const res = await fetch(`${base}/api/services`, { cache: "no-store", headers });
  return res.ok ? res.json() : [];
}

export default async function AdminServicesPage() {
  const cookieStore = await cookies();
  const token =
    cookieStore.get("auth")?.value ||
    cookieStore.get("token")?.value ||
    cookieStore.get("admin_token")?.value;

  const services = await fetchServices(token);

  return (
    <main className="p-8 space-y-6">
      <h1 className="text-2xl font-bold">Manage Services</h1>
      <AddForm />
      <div className="grid gap-3">
        {services.map((s) => <ServiceRow key={s._id} item={s} />)}
        {services.length === 0 && (
          <p className="text-gray-500">No services yet. Use the form above or click Seed.</p>
        )}
      </div>
    </main>
  );
}
