"use client";
import Link from "next/link";

export default function AboutTrustSection() {
  return (
    <section className="relative bg-[#0B0F16]">
      {/* soft top glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_260px_at_50%_-120px,rgba(139,0,0,0.14),transparent_70%)]" />
      <div className="relative max-w-7xl mx-auto px-4 pt-6 pb-16 md:pt-10 md:pb-20 grid md:grid-cols-2 gap-8 md:gap-12">
        {/* LEFT: About + Services */}
        <div>
          <p className="text-xs font-semibold text-[#FACC15]">About & Services</p>
          <h2 className="mt-1 text-2xl md:text-3xl font-extrabold text-white tracking-tight">
            Top Quality products.
          </h2>
          <p className="mt-3 text-gray-300 leading-7">
           Urban General Store - Your trusted local partner for daily living.From household essentials to persnal care.Quality products for your Family.
          </p>

          {/* bullets */}
          <ul className="mt-5 grid sm:grid-cols-2 gap-3 text-sm">
            <li className="flex items-start gap-2">
              <span className="mt-1.5 inline-block h-2 w-2 rounded-full bg-[#22C55E]" />
              <span className="text-gray-200">Grocery items</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1.5 inline-block h-2 w-2 rounded-full bg-[#1E90FF]" />
              <span className="text-gray-200">Bulk orders for restaurants/caterers</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1.5 inline-block h-2 w-2 rounded-full bg-[#FACC15]" />
              <span className="text-gray-200">Home delivery & click-and-collect</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1.5 inline-block h-2 w-2 rounded-full bg-[#8B0000]" />
              <span className="text-gray-200">Halal certification & special cuts</span>
            </li>
          </ul>

          {/* CTAs */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="/about"
              className="inline-flex items-center justify-center px-5 py-3 rounded-lg font-semibold text-white bg-[#8B0000] hover:brightness-110"
            >
              Learn More
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-5 py-3 rounded-lg font-semibold bg-gray-900 border border-gray-700 text-gray-200 hover:bg-gray-800"
            >
              Contact Us
            </Link>
            <a
              href="https://maps.app.goo.gl/kDJ5EFctH24xKren6"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center px-5 py-3 rounded-lg font-semibold text-gray-200 bg-[#101725] border border-gray-700 hover:bg-[#0F1A2A]"
            >
              View on Map
            </a>
          </div>
        </div>

        {/* RIGHT: Trust / Credentials card */}
        <div className="relative">
          {/* gradient frame */}
          <div className="rounded-2xl p-[1px] bg-gradient-to-br from-[#1E90FF33] via-[#8B000033] to-[#22C55E33]">
            <div className="rounded-2xl border border-gray-800 bg-[#111827] p-5 md:p-6">
              <div className="flex items-center justify-between">
                <h3 className="text-white font-bold text-lg">Business Credentials</h3>
                <span className="px-2.5 py-1 text-[11px] font-semibold rounded-md bg-[#FACC15] text-black">
                  Verified
                </span>
              </div>

              <div className="mt-4 space-y-3 text-sm">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 text-[#22C55E]">✔</span>
                  <div>
                    <p className="text-gray-400">Company Name</p>
                    <p className="text-gray-100 font-semibold">
                      Urban Generals Store LIMITED
                    </p>
                  </div>
                </div>

                

                <div className="flex items-start gap-3">
                  <span className="mt-0.5 text-[#22C55E]">✔</span>
                  <div>
                    <p className="text-gray-400">Business Address</p>
                    <p className="text-gray-100 font-semibold">
                     13-B Johar Town ,Lahore
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="mt-0.5 text-[#22C55E]">✔</span>
                  <div>
                    <p className="text-gray-400">Assurance</p>
                    <p className="text-gray-100 font-semibold">
                      Halal, hygiene & quality focus 
                    </p>
                  </div>
                </div>
              </div>

              {/* quick actions */}
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2">
                <a
                  href="https://wa.me/+923494742831"
                  target="_wa"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center px-4 py-2 rounded-lg font-semibold text-white bg-[#8B0000] hover:brightness-110"
                >
                  WhatsApp Order
                </a>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center px-4 py-2 rounded-lg font-semibold bg-gray-900 border border-gray-700 text-gray-200 hover:bg-gray-800"
                >
                  View Services
                </Link>
              </div>

              {/* tiny note */}
              <p className="mt-3 text-xs text-gray-400">
                * Certificates & full company info available on the About page.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
