"use client";
import Image from "next/image";
import Link from "next/link";

const offers = [
  {
    name: "Lamb Chops (Halal)",
    slug: "lamb-chops",
    image: "/lambchops.png",      // place in public/offers/
    price: 13.99,
    priceOld: 15.99,
    tag: "Meat",
    tagColor: "#8B0000",            // maroon
    badge: "Fresh Today",
  },
  {
    name: "Salmon Fillet",
    slug: "salmon-fillet",
    image: "/salmonfillet.png",
    price: 12.49,
    priceOld: 13.99,
    tag: "Seafood",
    tagColor: "#1E90FF",            // sea blue
    badge: "Seasonal",
  },
  {
    name: "Chicken Breast",
    slug: "chicken-breast",
    image: "/chickenbreast.png",
    price: 6.49,
    priceOld: 7.49,
    tag: "Poultry",
    tagColor: "#22C55E",            // fresh green
    badge: "Best Value",
  },
];

export default function OffersSection() {
  return (
    <section className="relative bg-[#0B0F16]">
      {/* subtle top glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_260px_at_50%_-120px,rgba(139,0,0,0.16),transparent_70%)]" />
      <div className="relative max-w-7xl mx-auto px-4 pt-4 pb-12 md:pb-16">
        {/* Title */}
        <div className="flex items-center justify-between gap-4 mb-5 md:mb-7">
          <div>
            <p className="text-xs font-semibold text-[#FACC15]">✨ Highlights</p>
            <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              Fresh Today & Weekly Offers
            </h2>
            <p className="text-sm text-gray-300 mt-1">
              Limited stock • Prices per kg may vary daily
            </p>
          </div>

          <Link
            href="/products"
            className="hidden md:inline-flex items-center px-4 py-2 rounded-lg bg-[#8B0000] text-white font-semibold hover:brightness-110"
          >
            View All Products
          </Link>
        </div>

        {/* Cards: mobile scroll, desktop grid */}
        <div className="grid md:grid-cols-3 gap-4 md:gap-6 overflow-x-auto md:overflow-visible snap-x md:snap-none [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {offers.map((item) => {
            const hasDiscount = item.priceOld && item.priceOld > item.price;
            const discount =
              hasDiscount
                ? Math.round(((item.priceOld - item.price) / item.priceOld) * 100)
                : 0;

            return (
              <article
                key={item.slug}
                className="group relative min-w-[84%] sm:min-w-[60%] md:min-w-0 snap-center"
              >
                {/* gradient border frame */}
                <div className="rounded-2xl p-[1px] bg-gradient-to-br from-[#1E90FF33] via-[#8B000033] to-[#22C55E33]">
                  <div className="relative rounded-2xl overflow-hidden border border-gray-800 bg-[#111827]">
                    {/* image */}
                    <div className="relative h-56 md:h-60">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        sizes="(min-width: 768px) 24rem, 90vw"
                        priority={false}
                      />
                      {/* gradient overlay bottom */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                      {/* top-left pills */}
                      <div className="absolute left-3 top-3 flex gap-2">
                        <span
                          className="px-2.5 py-1 text-[11px] font-semibold rounded-md text-white"
                          style={{ backgroundColor: item.tagColor }}
                        >
                          {item.tag}
                        </span>
                        <span className="px-2.5 py-1 text-[11px] font-semibold rounded-md bg-[#FACC15] text-black">
                          {item.badge}
                        </span>
                      </div>
                      {/* discount pill */}
                      {hasDiscount && (
                        <span className="absolute right-3 top-3 px-2 py-1 text-[11px] font-bold rounded-md bg-[#8B0000] text-white">
                          −{discount}%
                        </span>
                      )}
                    </div>

                    {/* content */}
                    <div className="p-4">
                      <h3 className="text-white font-bold text-lg leading-snug">
                        {item.name}
                      </h3>

                      {/* price row */}
                      <div className="mt-1 flex items-baseline gap-2">
                        <span className="text-white font-extrabold text-xl">
                          £{item.price.toFixed(2)}
                        </span>
                        {hasDiscount && (
                          <span className="text-gray-400 line-through text-sm">
                            £{item.priceOld.toFixed(2)}
                          </span>
                        )}
                        <span className="text-gray-400 text-xs">/ kg</span>
                      </div>

                      {/* actions */}
                      <div className="mt-4 flex gap-2">
                        <a
                          href={`https://wa.me/447000000000?text=${encodeURIComponent(
                            `Hi, I want to order: ${item.name}`
                          )}`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center justify-center px-4 py-2 rounded-lg font-semibold text-white bg-[#8B0000] hover:brightness-110"
                        >
                          Order Now
                        </a>
                        <Link
                          href={`/products/${item.slug}`}
                          className="inline-flex items-center justify-center px-4 py-2 rounded-lg font-semibold bg-gray-900 border border-gray-700 text-gray-200 hover:bg-gray-800"
                        >
                          View
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* mobile CTA */}
        <div className="mt-6 md:hidden">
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
