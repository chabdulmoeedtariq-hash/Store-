"use client";
import Link from "next/link";
import Image from "next/image";

export default function HomeHero() {
  return (
    <section className="relative overflow-hidden bg-[#0B0F16]">
      {/* subtle maroon glow across the top */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(1200px_420px_at_50%_-120px,rgba(139,0,0,0.28),transparent_70%)]" />

      <div className="relative max-w-7xl mx-auto px-4 py-14 md:py-20 grid md:grid-cols-2 gap-10">
        {/* LEFT: headline + badges + CTAs */}
        <div className="flex flex-col justify-center">
          <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#FACC15]">
            ✨ Fresh Today • Seasonal Discounts
          </span>

          <h1 className="mt-2 text-3xl md:text-5xl font-extrabold tracking-tight text-white">
            Everything your Home Needs
          </h1>

          <p className="mt-4 text-gray-300 leading-7 max-w-xl">
            Urban General Store - Your trusted local partner for daily living.From household essentials to persnal care.Quality products for your Family.
          </p>

          {/* trust & location badges */}
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#1C1C1C] border border-gray-700 text-gray-200">
              📍 13-B Johar Town,Lahore
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#1C1C1C] border border-gray-700 text-[#22C55E]">
              ✅ Halal Certified
            </span>
            
          </div>

          {/* CTAs */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="/products"
              className="inline-flex items-center justify-center px-5 py-3 rounded-lg font-semibold text-white bg-[#8B0000] hover:brightness-110"
            >
              Shop Products
            </Link>

            <a
              href="https://wa.me/+923494742831?text=Hi%20Usman%E2%80%99s%2C%20I%20want%20to%20order"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center px-5 py-3 rounded-lg font-semibold text-gray-200 bg-gray-900 border border-gray-700 hover:bg-gray-800"
            >
              Order on WhatsApp
            </a>

            <a
              href="https://maps.app.goo.gl/uDe4ww9FCXbhU7sF6"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center px-5 py-3 rounded-lg font-semibold text-gray-200 bg-[#101725] border border-gray-700 hover:bg-[#0F1A2A]"
            >
              Get Directions
            </a>
          </div>
        </div>

        {/* RIGHT: collage (big meat + two small tiles) */}
        <div className="relative">
          {/* soft blue/green glow behind tiles */}
          <div className="pointer-events-none absolute -inset-6 md:-inset-8 rounded-[28px] blur-2xl bg-[radial-gradient(420px_220px_at_70%_20%,rgba(30,144,255,0.18),transparent_60%),radial-gradient(420px_220px_at_30%_80%,rgba(34,197,94,0.18),transparent_60%)]" />

          <div className="relative grid grid-cols-2 grid-rows-2 gap-3 md:gap-4">
            {/* Big meat tile */}
            <div className="col-span-2 row-span-2 md:col-span-1 md:row-span-2">
              <div className="group relative h-64 md:h-[26rem] rounded-2xl overflow-hidden border border-gray-800 bg-[#121826]">
                <Image
                  src="/hero1.jpg"  // place at public/hero/meat.jpg (or .webp)
                  alt="Fresh marbled beef steaks at the butcher counter"
                  fill
                  sizes="(min-width: 768px) 36rem, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  priority
                />
                <span className="absolute bottom-3 left-3 px-2.5 py-1 text-xs rounded-md font-semibold bg-[#8B0000] text-white">
                  Fresh Daily
                </span>
              </div>
            </div>

            {/* Small snacks tile */}
            <div className="hidden md:block">
              <div className="group relative h-40 rounded-xl overflow-hidden border border-gray-800 bg-[#121826]">
                <Image
                  src="/hero2.jpg"  // public/hero/hero2.jpg
                  alt="Salmon fillet on ice with lemon slices"
                  fill
                  sizes="14rem"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute bottom-2 left-2 px-2 py-0.5 text-[11px] rounded bg-[#1E90FF] text-white font-semibold">
                  snacks
                </span>
              </div>
            </div>

            {/* Small poultry tile */}
            <div className="hidden md:block">
              <div className="group relative h-40 rounded-xl overflow-hidden border border-gray-800 bg-[#121826]">
                <Image
                  src="/hero3.jpg" // public/hero/hero3.jpg
                  alt="Fresh poultry prepared with herbs"
                  fill
                  sizes="14rem"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute bottom-2 left-2 px-2 py-0.5 text-[11px] rounded bg-[#22C55E] text-white font-semibold">
                 Cleaning
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
