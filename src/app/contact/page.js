// app/contact/page.jsx
"use client";

import AboutBanner from "@/components/about/AboutBanner";
import Footer from "@/components/Footer";
import ContactForm from "@/components/contact/ContactForm";
import { Phone, Mail, MapPin, Clock, MessageSquare } from "lucide-react";

export default function ContactPage() {
  const card =
    "rounded-2xl border border-white/10 bg-[#0f1524] p-6 shadow-[0_10px_30px_rgba(0,0,0,0.35)]";

  return (
    <div className="bg-[#0b0f16]">
      {/* Top banner */}
      <AboutBanner title="Contact Us" breadcrumb="contact" />

      {/* Main (centered, 60/40) */}
      <section className="py-16 md:py-20">
        <div className="px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-[1.6fr_1fr] gap-12 max-w-[1200px] mx-auto items-start">
            {/* LEFT: Form (wider) */}
            <div className="min-w-0">
              <div className={card}>
                <div className="mb-5 flex items-center justify-between">
                  <h3 className="text-lg md:text-xl font-semibold text-white">
                    Send us a message
                  </h3>
                  <span className="rounded-full bg-[#1f2937] px-3 py-1 text-xs text-gray-300">
                    Response ASAP
                  </span>
                </div>
                <ContactForm />
              </div>
            </div>

            {/* RIGHT: Info sidebar */}
            <aside className="space-y-6">
              {/* Address + Map */}
              <div className={card}>
                <div className="mb-3 flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-[#4f6efc]" />
                  <h3 className="font-semibold text-white">Our Address</h3>
                </div>
                <p className="text-sm text-gray-300">
                  78 High Street, Ashford, Kent
                </p>
                <a
                  href="https://maps.app.goo.gl/uDe4ww9FCXbhU7sF6"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-block text-sm font-medium text-[#a855f7] hover:underline"
                >
                  Get Directions →
                </a>
                <div className="mt-4 overflow-hidden rounded-xl ring-1 ring-white/10">
                  <div className="aspect-video">
                    <iframe
                      title="Map to 78 High St Ashford"
                      src="https://maps.app.goo.gl/uDe4ww9FCXbhU7sF6"
                      className="h-full w-full"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>

              {/* Contact */}
              <div className={card}>
                <h3 className="mb-3 font-semibold text-white">Contact</h3>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-[#4f6efc]" />
                    <a href="tel:+441234567890" className="hover:underline">
                      +44 1234 567 890
                    </a>
                  </li>
                  <li className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-[#a855f7]" />
                    <a href="mailto:info@example.com" className="hover:underline">
                      info@example.com
                    </a>
                  </li>
                  <li className="flex items-center gap-2">
                    <MessageSquare className="h-4 w-4 text-[#25D366]" />
                    <a
                      href="https://wa.me/+923494742831"
                      target="_blank"
                      rel="noreferrer"
                      className="hover:underline"
                    >
                      WhatsApp
                    </a>
                  </li>
                </ul>
              </div>

              {/* Opening Hours */}
              <div className={card}>
                <div className="mb-3 flex items-center gap-2">
                  <Clock className="h-5 w-5 text-[#4f6efc]" />
                  <h3 className="font-semibold text-white">Opening Hours</h3>
                </div>
                <div className="text-sm text-gray-300 space-y-1">
                  <p>Mon – Sat: 9:00 AM – 8:00 PM</p>
                  <p>Sun: 10:00 AM – 6:00 PM</p>
                  <p className="text-xs opacity-70">* Confirm timings on holidays.</p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
