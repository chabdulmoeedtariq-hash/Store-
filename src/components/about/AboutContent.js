import { Sparkles, Beef, Fish, Drumstick, ShieldCheck, Building2, Hash, MapPin, BadgeCheck, MessageCircle, Navigation } from "lucide-react";

export default function AboutContent() {
  return (
    <section className="relative bg-[#0B0F16]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_240px_at_50%_-120px,rgba(139,0,0,0.14),transparent_70%)]" />
      <div className="relative max-w-7xl mx-auto px-4 py-10 md:py-14 grid lg:grid-cols-3 gap-8">
        {/* LEFT: Story + Values + Mission */}
        <div className="lg:col-span-2">
          {/* heading */}
          <div className="inline-flex items-center gap-2 text-[#FACC15] text-xs font-semibold">
            <Sparkles className="h-4 w-4" />
            Our Story
          </div>
          <h2 className="mt-1 text-2xl md:text-3xl font-extrabold text-white tracking-tight">
            Fresh, halal & responsibly sourced — daily.
          </h2>
          <p className="mt-3 text-gray-300 leading-7">
            Usman’s Meat &amp; Fish is a trusted local butcher &amp; fishmonger in Ashford, Kent —
            serving households, restaurants and local businesses. We focus on quality, hygiene
            and customer satisfaction, ensuring responsibly sourced meat, poultry and seafood
            prepared fresh every day.
          </p>

          {/* icon bullets */}
          <div className="mt-6 grid sm:grid-cols-2 gap-3">
            <Feature icon={<Beef className="h-5 w-5 text-white" />} dot="#8B0000" title="Premium Meat">
              Fresh beef & lamb — careful handling & daily prep
            </Feature>
            <Feature icon={<Fish className="h-5 w-5 text-white" />} dot="#1E90FF" title="Seafood">
              Salmon &amp; more — displayed on ice for freshness
            </Feature>
            <Feature icon={<Drumstick className="h-5 w-5 text-white" />} dot="#22C55E" title="Poultry">
              Chicken cuts — prepared to order
            </Feature>
            <Feature icon={<ShieldCheck className="h-5 w-5 text-white" />} dot="#FACC15" title="Hygiene & Halal">
              Hygiene-first operations & halal focus
            </Feature>
          </div>

          {/* mission card */}
          <div className="mt-8 rounded-2xl p-[1px] bg-gradient-to-br from-[#1E90FF33] via-[#8B000033] to-[#22C55E33]">
            <div className="rounded-2xl border border-gray-800 bg-[#111827] p-5">
              <div className="flex items-center gap-2 text-[#FACC15] text-xs font-semibold">
                <BadgeCheck className="h-4 w-4" />
                Our Mission
              </div>
              <p className="mt-2 text-gray-100 font-semibold">
                To provide fresh, high-quality meat and fish with exceptional customer service.
              </p>
              <p className="mt-2 text-sm text-gray-300">
                We aim to be Ashford’s most trusted destination for premium halal meat, seafood and poultry —
                consistent quality, fair pricing and friendly service.
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT: Business credentials card */}
        <aside className="lg:col-span-1">
          <div className="rounded-2xl p-[1px] bg-[conic-gradient(from_180deg_at_50%_50%,#1E90FF33_0deg,#8B000033_135deg,#22C55E33_270deg,#1E90FF33_360deg)]">
            <div className="rounded-2xl border border-gray-800 bg-[#111827] p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Building2 className="h-5 w-5 text-white/90" />
                  <h3 className="text-white font-bold">Business Credentials</h3>
                </div>
                <span className="px-2.5 py-1 text-[11px] font-semibold rounded-md bg-[#FACC15] text-black">
                  Verified
                </span>
              </div>

              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex items-start gap-2">
                  <Building2 className="h-4 w-4 mt-0.5 text-white/70" />
                  <div>
                    <dt className="text-gray-400">Company Name</dt>
                    <dd className="text-gray-100 font-semibold">
                      MR CASH &amp; CARRY AND BUTCHER SHOP LIMITED
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Hash className="h-4 w-4 mt-0.5 text-white/70" />
                  <div>
                    <dt className="text-gray-400">Company Number</dt>
                    <dd className="text-gray-100 font-semibold">16432022</dd>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 mt-0.5 text-white/70" />
                  <div>
                    <dt className="text-gray-400">Business Address</dt>
                    <dd className="text-gray-100 font-semibold">
                      78 High Street, Ashford, Kent
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <ShieldCheck className="h-4 w-4 mt-0.5 text-white/70" />
                  <div>
                    <dt className="text-gray-400">Assurance</dt>
                    <dd className="text-gray-100 font-semibold">Halal, hygiene & quality focus</dd>
                  </div>
                </div>
              </dl>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2">
                <a
                  href="https://wa.me/+923494742831"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-semibold text-white bg-[#8B0000] hover:brightness-110"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
                <a
                  href="https://share.google/uIhxvJ62I8OFIdlrk"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-semibold bg-gray-900 border border-gray-700 text-gray-200 hover:bg-gray-800"
                >
                  <Navigation className="h-4 w-4" />
                  Directions
                </a>
              </div>

              <p className="mt-3 text-xs text-gray-400">
                * Certificates &amp; full details available on request.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

/* small subcomponent for icon bullets */
function Feature({ icon, dot, title, children }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-gray-800 bg-[#111827] p-4">
      <div className="absolute -inset-px rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
           style={{ background: "conic-gradient(from 180deg at 50% 50%, #1E90FF22 0deg, #8B000022 135deg, #22C55E22 270deg, #1E90FF22 360deg)" }} />
      <div className="flex items-start gap-3 relative">
        <div className="shrink-0 grid place-items-center h-9 w-9 rounded-xl"
             style={{ backgroundColor: "#151A23", border: "1px solid #223046" }}>
          <span className="relative">
            {/* colored dot behind icon */}
            <span className="absolute -inset-1 rounded-full opacity-60" style={{ backgroundColor: dot }} />
            <span className="relative">{icon}</span>
          </span>
        </div>
        <div>
          <p className="text-white font-semibold">{title}</p>
          <p className="text-sm text-gray-300 mt-0.5">{children}</p>
        </div>
      </div>
    </div>
  );
}
