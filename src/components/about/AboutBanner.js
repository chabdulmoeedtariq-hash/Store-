"use client";
import Link from "next/link";

export default function AboutBanner({
  title = "About Us",
  breadcrumb = "about",
  subtitle,
  align = "left", // "left" | "center"
}) {
  const center = align === "center";

  return (
    <section className="relative border-b border-white/10 bg-gradient-to-b from-[#0b0f16] to-[#0f1524]">
      <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-10 md:py-14 ${center ? "text-center" : ""}`}>
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className={`text-xs text-gray-400 mb-2 ${center ? "flex items-center justify-center gap-1" : ""}`}
        >
          <Link href="/" className="hover:text-white">Home</Link>
          <span className="mx-1">/</span>
          <span className="capitalize">{breadcrumb}</span>
        </nav>

        {/* Title + optional subtitle */}
        <h1 className="text-2xl md:text-3xl font-bold text-white">{title}</h1>
        {subtitle && <p className="mt-2 text-sm text-gray-300">{subtitle}</p>}
      </div>
    </section>
  );
}
