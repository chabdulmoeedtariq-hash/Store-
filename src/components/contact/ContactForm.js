// src/components/contact/ContactForm.js
"use client";
import { useState, useTransition } from "react";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [status, setStatus] = useState(null);
  const [isPending, startTransition] = useTransition();

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function onSubmit(e) {
    e.preventDefault();
    setStatus(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json?.ok === false) throw new Error(json?.detail || json?.message || `Failed (${res.status})`);

      setStatus({ type: "success", text: "Thanks! We’ll get back to you shortly." });
      setForm({ name: "", email: "", phone: "", message: "" });
      startTransition(() => {}); // optional refresh elsewhere
    } catch (err) {
      setStatus({ type: "error", text: err.message });
    }
  }

  const inputCls =
    "w-full rounded-lg px-3 py-2 bg-[#0b0f16] border border-white/10 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/20";

  return (
    <form onSubmit={onSubmit} className="grid gap-3">
      <div className="grid sm:grid-cols-2 gap-3">
        <input
          className={inputCls}
          name="name"
          placeholder="Your name *"
          value={form.name}
          onChange={onChange}
          required
        />
        <input
          className={inputCls}
          type="email"
          name="email"
          placeholder="Email (optional)"
          value={form.email}
          onChange={onChange}
        />
        <input
          className={`${inputCls} sm:col-span-2`}
          name="phone"
          placeholder="Phone (optional)"
          value={form.phone}
          onChange={onChange}
        />
      </div>

      <textarea
        className={inputCls}
        name="message"
        rows={6}
        placeholder="Your message *"
        value={form.message}
        onChange={onChange}
        required
      />

      {status && (
        <p className={`text-sm ${status.type === "success" ? "text-green-500" : "text-red-400"}`}>
          {status.text}
        </p>
      )}

      <button
        className="w-full bg-white text-black font-medium rounded-lg px-4 py-2 disabled:opacity-60"
        disabled={isPending}
      >
        {isPending ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
