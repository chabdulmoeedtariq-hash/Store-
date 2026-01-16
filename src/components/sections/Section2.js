"use client";
import Link from "next/link";
import Image from "next/image";

const categories = [
  {
    title: "HouseHold",
    slug: "HouseHold",
    image: "/hero1.jpg",       // put images in public/categories/
    color: "#8B0000",                     // maroon
    blurb: "Cleaning supplies and utility items",
  },
  {
    title: "Pantary",
    slug: "Pantary",
    image: "/grains.jpg",
    color: "#1E90FF",                     // sea blue
    blurb: "Grains,oils,spices",
  },
  {
    title: "Persnol Care",
    slug: "Persnol Care",
    image: "/persnol.jpg",
    color: "#22C55E",                     // fresh green
    blurb: "Toiletries and hygiene products",
  },
  // (optional) enable this fourth card if you want
  // {
  //   title: "Special Cuts",
  //   slug: "special-cuts",
  //   image: "/categories/special.jpg",
  //   color: "#FACC15",                   // gold accent
  //   blurb: "Custom prep on request",
  // },
];

export default function CategoriesSection() {
  return (
    <section className="relative bg-[#0B0F16]">
      {/* soft top glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_240px_at_50%_-120px,rgba(139,0,0,0.14),transparent_70%)]" />
      <div className="relative max-w-7xl mx-auto px-4 pt-4 pb-14 md:pb-20">
        {/* Heading */}
        <div className="mb-6 md:mb-8">
          <p className="text-xs font-semibold text-[#FACC15]">Browse by Category</p>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
            HouseHold,Pantary And Persnol Care- Ready to Deliver
          </h2>
          
        </div>

        {/* Grid */}
        <div className="grid gap-4 md:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/products?category=${encodeURIComponent(c.slug)}`}
              className="group relative rounded-2xl overflow-hidden border border-gray-800 bg-[#111827] focus:outline-none focus:ring-2 focus:ring-offset-0 focus:ring-[#8B0000]"
            >
              {/* gradient frame */}
              <div className="absolute -inset-px rounded-2xl pointer-events-none bg-[conic-gradient(from_180deg_at_50%_50%,#1E90FF22_0deg,#8B000022_120deg,#22C55E22_240deg,#1E90FF22_360deg)] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* image */}
              <div className="relative h-48 md:h-56">
                <Image
                  src={c.image}
                  alt={`${c.title} category`}
                  fill
                  sizes="(min-width: 1024px) 28rem, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  priority={false}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent" />
                {/* top-left tag */}
                <span
                  className="absolute left-3 top-3 px-2.5 py-1 text-[11px] font-semibold rounded-md text-white"
                  style={{ backgroundColor: c.color }}
                >
                  {c.title}
                </span>
              </div>

              {/* content */}
              <div className="p-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-white font-bold text-lg">{c.title}</h3>
                  <span
                    className="inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-semibold text-black"
                    style={{ backgroundColor: "#FACC15" }} // gold accent
                  >
                    Quick Link
                  </span>
                </div>
                <p className="mt-1 text-sm text-gray-300">{c.blurb}</p>

                <div className="mt-3">
                  <span
                    className="inline-flex items-center px-3 py-2 rounded-lg text-sm font-semibold text-white transition-colors"
                    style={{ backgroundColor: c.color }}
                  >
                    Browse {c.title}
                    <svg
                      className="ml-2 h-4 w-4 opacity-90"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* all products button */}
        <div className="mt-8">
          <Link
            href="/products"
            className="inline-flex items-center px-4 py-2 rounded-lg bg-[#8B0000] text-white font-semibold hover:brightness-110"
          >
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
}
