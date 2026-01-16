"use client";

import React from "react";
import { motion } from "framer-motion";
import Button from "@/components/ui/button";
import Badge from "@/components/ui/badge";

// Emoji icons (simple) – chahein to lucide-react use karlain
const IconMeat = () => <span>🥩</span>;
const IconBulk = () => <span>📦</span>;
const IconDelivery = () => <span>🚚</span>;
const IconHalal = () => <span>🕌</span>;

const SERVICES = [
  {
    id: "service-1",
    title: "Fresh Meat & Fish Supply",
    description:
      "High-quality, responsibly sourced meat, poultry, and seafood delivered fresh daily.",
    icon: <IconMeat />,
    highlight: "Fresh Today",
  },
  {
    id: "service-2",
    title: "Bulk Orders for Restaurants & Caterers",
    description:
      "Reliable wholesale supply for restaurants, takeaways, and catering businesses.",
    icon: <IconBulk />,
    highlight: "Wholesale",
  },
  {
    id: "service-3",
    title: "Home Delivery",
    description:
      "Convenient delivery options available for households and businesses in Ashford.",
    icon: <IconDelivery />,
    highlight: "Local",
  },
  {
    id: "service-4",
    title: "Halal Certification",
    description:
      "All products are Halal-certified, ensuring trust and quality for our customers.",
    icon: <IconHalal />,
    highlight: "Halal",
  },
];

function ServiceCard({ service }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      viewport={{ once: true }}
      className="rounded-2xl border border-white/10 bg-white/5 hover:border-white/20 p-6 shadow-sm"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="h-12 w-12 rounded-xl bg-[#8B0000] grid place-items-center text-2xl shadow-md">
          {service.icon}
        </div>
        <Badge className="bg-[#2ECC71] text-black">{service.highlight}</Badge>
      </div>
      <h3 className="text-xl font-semibold text-white">{service.title}</h3>
      <p className="mt-2 text-sm text-white/70">{service.description}</p>
    </motion.div>
  );
}

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-[#0B0F16] text-white">
      {/* Header Section */}
      <section className="border-b border-white/10 bg-gradient-to-r from-[#0B0F16] via-[#1C1C1C] to-[#0B0F16]">
        <div className="mx-auto max-w-7xl px-6 py-10">
          <h1 className="text-3xl font-extrabold tracking-tight">Our Services</h1>
          <p className="mt-2 text-white/60 text-sm">
            Delivering freshness, quality, and trust every day.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
          {SERVICES.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-12 rounded-3xl border border-white/10 bg-white/5 p-8 text-center">
          <h3 className="text-xl md:text-2xl font-bold">
            Need a custom order or have questions?
          </h3>
          <p className="text-white/70 mt-2">
            Contact us directly and we’ll be happy to help.
          </p>
          <Button className="mt-4 bg-[#8B0000]">📞 Contact Us</Button>
        </div>
      </section>
    </div>
  );
}
