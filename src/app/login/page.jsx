"use client";
import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault();
    setErr("");
    try {
      await axios.post("/api/auth/login", {
        email: email.trim().toLowerCase(),
        password: password.trim(),
      }, { headers: { "Content-Type": "application/json" } });
      router.push("/admin");   // ✅ cookie set hone ke baad redirect
    } catch (e) {
      setErr(e?.response?.data?.error || "Login failed");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="p-6 space-y-3 max-w-sm">
      <input className="border p-2 w-full" placeholder="Email"
             value={email} onChange={e=>setEmail(e.target.value)} />
      <input className="border p-2 w-full" type="password" placeholder="Password"
             value={password} onChange={e=>setPassword(e.target.value)} />
      <button className="bg-black text-white px-4 py-2 rounded">Login</button>
      {err && <p className="text-red-600 text-sm">{err}</p>}
    </form>
  );
}
