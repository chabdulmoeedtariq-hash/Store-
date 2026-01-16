"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import Badge from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import Select from "@/components/ui/select";
import Modal from "@/components/ui/modal";
import Textarea from "@/components/ui/textarea";
import Label from "@/components/ui/label";
import Checkbox from "@/components/ui/checkbox";

// ---- Icons (simple emojis to avoid extra deps; replace with lucide-react if you like) ----
const IconSearch = () => <span className="opacity-70">🔎</span>;
const IconFilter = () => <span className="opacity-70">⚙️</span>;
const IconCart = () => <span>🛒</span>;
const IconPhone = () => <span>📞</span>;
const IconCheck = () => <span>✅</span>;
const IconFish = () => <span>🐟</span>;
const IconBeef = () => <span>🥩</span>;
const IconDrumstick = () => <span>🍗</span>;
const IconScissors = () => <span>✂️</span>;

const THEME = {
  maroon: "#8B0000",
  navy: "#0B0F16",
  green: "#2ECC71",
  blue: "#3B82F6",
  gold: "#FACC15",
};

// ----------------------------- Types (JS: just comments) -----------------------------
// Category: "HouseHold" | "Fish" | "Poultry" | "Special Cuts"

// ----------------------------- Mock Data (swap with CMS/API later) -----------------------------
const PRODUCTS = [
  {
    id: "Household-01",
    name: "Lemon max ",
    category: "HouseHold",
    image:"/lemonmax.webp",
    description: "Dish washing liquid.",
    price: 350,
    halal: true,
    freshToday: true,
  },
  {
    id: "Household-02",
    name: "Dalda Cooking Oil",
    category: "HouseHold",
    image:"/daldaoil.webp",
    description: "1 litre Cooking oil.",
    price: 500,
    halal: true,
  },
  {
    id: "Pantary-01",
    name: "white chana",
    category: "Pantary",
    image:"/white-chana.jpg",
    description: "kabuli chana.",
    price: 150,
    halal: true,
    freshToday: true,
  },
  {
    id: "Pantary-02",
    name: "Black Chana",
    category: "Pantary",
    image:"/kala-chana.jpg",
    description: "chickpeas.",
    price: 150,
  },
  {
    id: "Pantary-03",
    name: "Rice",
    category: "Pantary",
    image:"/rice.jpg",
    description: "Lean and versatile—perfect for everyday cooking.",
    price: 350,
    halal: true,
  },
  {
    id: "Pantary-04",
    name: "Slanty Pasta",
    category: "Pantary",
    image:
      "/pasta.jpg",
    description: "slanty white pasta.",
    price: 120,
    halal: true,
    freshToday: true,
  },
  {
    id: "Pantary-05",
    name: "Brown Pasta",
    category: "Pantary",
    image:"/brownpasta.jpg",
    description: "Healthy Brown Pasta.",
    price: 120,
  },
  {
    id: "persnolcare-01",
    name: "Skin Care KIt",
    category: "PersnolCare",
    image:"/skin.webp",
    description: "Classic butcher-made sausages; great on grill.",
    price: 1200,
  },
];

// ----------------------------- Category Icons -----------------------------
const CategoryIcon = {
  Meat: <IconBeef />,
  Fish: <IconFish />,
  Poultry: <IconDrumstick />,
  "Special Cuts": <IconScissors />,
};

// ----------------------------- Category Tabs -----------------------------
function CategoryTabs({ value, onChange }) {
  const items = ["All", "HouseHold", "Pantary", "PersnolCare", "Special Cuts"];
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((c) => (
        <button
          key={c}
          onClick={() => onChange(c)}
          className={[
            "px-4 py-2 rounded-2xl text-sm font-medium border transition",
            value === c
              ? "bg-[#8B0000] text-white border-[#8B0000] shadow"
              : "bg-white/5 text-white border-white/10 hover:border-white/30",
          ].join(" ")}
        >
          <div className="flex items-center gap-2">
            {c !== "All" && <span>{CategoryIcon[c]}</span>}
            <span>{c}</span>
          </div>
        </button>
      ))}
    </div>
  );
}

// ----------------------------- Filter Bar -----------------------------
function FilterBar({ query, setQuery, sort, setSort }) {
  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-3 items-center">
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm">
          <IconSearch />
        </span>
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products…"
          className="pl-9 bg-white/5 border-white/10 text-white placeholder:text-white/50"
        />
      </div>
      <div className="flex items-center justify-start md:justify-end gap-2">
        <span className="text-sm">
          <IconFilter />
        </span>
        <Select
          value={sort}
          onChange={(v) => setSort(v)}
          options={[
            { value: "name-asc", label: "Name (A–Z)" },
            { value: "price-asc", label: "Price (Low → High)" },
            { value: "price-desc", label: "Price (High → Low)" },
          ]}
          className="w-48 bg-white/5 border-white/10 text-white"
          popoverClassName="bg-[#0B0F16] text-white border-white/10"
        />
      </div>
    </div>
  );
}

// ----------------------------- Inquiry Modal -----------------------------
function InquiryModal({ product }) {
  const [open, setOpen] = useState(false);
  const [qty, setQty] = useState(1);
  const [notes, setNotes] = useState("");
  const [whatsapp, setWhatsapp] = useState(true);

  const handleSubmit = () => {
    // TODO: connect to API or WhatsApp deep link here
    // Example WhatsApp: `https://wa.me/<phone>?text=${encodeURIComponent(message)}`
    setOpen(false);
    alert("Inquiry submitted (demo). Connect this to your API/WhatsApp.");
  };

  return (
    <>
      <Button
        onClick={() => setOpen(true)}
        className="w-full bg-[#8B0000] hover:opacity-90"
      >
        <span className="mr-2 text-sm">
          <IconCart />
        </span>
        Order / Inquiry
      </Button>

      <Modal open={open} onClose={() => setOpen(false)}>
        <div className="text-white">
          <h3 className="text-xl font-bold">Order / Inquiry</h3>
          <div className="mt-4 space-y-4">
            <div>
              <Label>Product</Label>
              <div className="mt-1 p-3 bg-white/5 rounded-xl border border-white/10">
                <div className="font-semibold">{product.name}</div>
                <div className="text-sm text-white/60">{product.category}</div>
              </div>
            </div>
            <div>
              <Label>Quantity (kg / pcs)</Label>
              <Input
                type="number"
                min={1}
                value={qty}
                onChange={(e) => setQty(parseInt(e.target.value || "1"))}
                className="bg-white/5 border-white/10 text-white"
              />
            </div>
            <div>
              <Label>Notes</Label>
              <Textarea
                placeholder="Cutting preference, delivery request, etc."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="bg-white/5 border-white/10 text-white"
              />
            </div>
            <div className="flex items-center gap-2">
              <Checkbox
                checked={whatsapp}
                onChange={setWhatsapp}
                id="whatsapp"
              />
              <Label htmlFor="whatsapp">Contact me on WhatsApp</Label>
            </div>
            <Button
              onClick={handleSubmit}
              className="w-full bg-[#2ECC71] text-black hover:opacity-90"
            >
              <span className="mr-2 text-sm">
                <IconPhone />
              </span>
              Submit Inquiry
            </Button>
            <p className="text-xs text-white/50">
              (This can post to your API or send an email/WhatsApp message.)
            </p>
          </div>
        </div>
      </Modal>
    </>
  );
}

// ----------------------------- Product Card -----------------------------
function ProductCard({ product }) {
  return (
    <Card className="overflow-hidden bg-white/5 border-white/10 hover:border-white/20 transition rounded-2xl">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover"
        />
        {product.freshToday && (
          <Badge className="absolute left-3 top-3 bg-[#3B82F6]">Fresh Today</Badge>
        )}
        {product.halal && (
          <div className="absolute right-3 top-3 flex items-center gap-1 text-xs bg-white/90 text-[#0B0F16] px-2 py-1 rounded-full">
            <IconCheck /> Halal
          </div>
        )}
      </div>
      <CardContent className="p-4 space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-semibold text-white leading-tight">
              {product.name}
            </h3>
            <p className="text-sm text-white/60 mt-1">{product.description}</p>
          </div>
          <Badge className="bg-[#FACC15] text-black">{product.category}</Badge>
        </div>
        <div className="flex items-center justify-between">
          <div className="text-white font-semibold">
            {typeof product.price === "number" ? (
              <>£{product.price.toFixed(2)}</>
            ) : (
              <span className="text-white/60">Price on inquiry</span>
            )}
          </div>
          <InquiryModal product={product} />
        </div>
      </CardContent>
    </Card>
  );
}

// ----------------------------- Products Grid -----------------------------
function ProductsGrid({ items }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
      {items.map((p) => (
        <motion.div
          key={p.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
        >
          <ProductCard product={p} />
        </motion.div>
      ))}
    </div>
  );
}

// ----------------------------- Page Wrapper -----------------------------
export default function ProductsPage() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("name-asc");

  const filtered = useMemo(() => {
    let list = PRODUCTS.slice();
    if (category !== "All") list = list.filter((p) => p.category === category);
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }
    switch (sort) {
      case "price-asc":
        list.sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
        break;
      case "price-desc":
        list.sort((a, b) => (b.price ?? -Infinity) - (a.price ?? -Infinity));
        break;
      default:
        list.sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [category, query, sort]);

  return (
    <div className="min-h-screen bg-[#0B0F16] text-white">
      {/* Header */}
      <section className="border-b border-white/10 bg-gradient-to-r from-[#0B0F16] via-[#1C1C1C] to-[#0B0F16]">
        <div className="mx-auto max-w-7xl px-6 py-10">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl grid place-items-center bg-[#8B0000] shadow-lg">
              🥩
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
                Products
              </h1>
              <p className="text-white/60 text-sm">
                Fresh Meat • Fish • Poultry • Special Cuts
              </p>
            </div>
          </div>
          <div className="mt-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <CategoryTabs value={category} onChange={setCategory} />
            <FilterBar
              query={query}
              setQuery={setQuery}
              sort={sort}
              setSort={setSort}
            />
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto max-w-7xl px-6 py-10 space-y-8">
        {/* Highlights / Badges */}
        <div className="flex flex-wrap items-center gap-2">
          <Badge className="bg-[#2ECC71] text-black">Halal Options</Badge>
          <Badge className="bg-[#3B82F6]">Fresh Today</Badge>
          <Badge className="bg-[#FACC15] text-black">Special Offers</Badge>
        </div>

        <ProductsGrid items={filtered} />

        {/* CTA */}
        <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8 text-center">
          <h3 className="text-xl md:text-2xl font-bold">
            Looking for bulk orders or restaurant supply?
          </h3>
          <p className="text-white/70 mt-2">
            We handle catering and wholesale requests with reliable delivery
            options.
          </p>
          <Button className="mt-4 bg-[#8B0000]">
            <span className="mr-2 text-sm">
              <IconPhone />
            </span>
            Contact Us
          </Button>
        </div>
      </section>

      {/* Footer mini */}
      <footer className="mt-8 border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-8 text-sm text-white/60">
          © {new Date().getFullYear()} Usman’s Meat & Fish Shop — 78 High
          Street, Ashford, Kent
        </div>
      </footer>
    </div>
  );
}
