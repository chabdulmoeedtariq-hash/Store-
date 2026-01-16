import { cookies } from "next/headers";

export const dynamic = "force-dynamic";

async function getUsers(token = "") {
  const headers = token ? { Authorization: `Bearer ${token}` } : undefined;
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ""}/api/users`, {
    cache: "no-store",
    headers,
  });
  if (!res.ok) return [];
  return res.json();
}

export default async function UsersPage() {
  const cookieStore = await cookies();
  const token =
    cookieStore.get("auth")?.value ||
    cookieStore.get("token")?.value ||
    cookieStore.get("admin_token")?.value;

  const users = await getUsers(token);

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-6">Users</h1>
      <table className="min-w-full border border-gray-200 bg-white rounded-lg shadow">
        <thead className="bg-gray-100">
          <tr>
            <th className="text-left py-2 px-3 border-b">Name</th>
            <th className="text-left py-2 px-3 border-b">Email</th>
            <th className="text-left py-2 px-3 border-b">Role</th>
          </tr>
        </thead>
        <tbody>
          {users.length > 0 ? (
            users.map((u) => (
              <tr key={u._id} className="hover:bg-gray-50">
                <td className="py-2 px-3 border-b">{u.name}</td>
                <td className="py-2 px-3 border-b">{u.email}</td>
                <td className="py-2 px-3 border-b">{u.role}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3" className="text-center py-4 text-gray-500">
                No users found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </main>
  );
}
