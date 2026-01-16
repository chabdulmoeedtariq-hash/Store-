// src/ui/Header.js
"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";


const navItems = [
  { name: "Home", href: "/", match: "exact" },
  { name: "About", href: "/about", match: "exact" },
  { name: "Services", href: "/services", match: "exact" },
  { name: "Products", href: "/products", match: "startsWith" },
  { name: "Contact", href: "/contact", match: "exact" },
  { name: "Cart", href:"/cart",match:"exact"},
];

function isActive(pathname, href, match = "exact") {
  return match === "startsWith"
    ? pathname === href || pathname.startsWith(href + "/")
    : pathname === href;
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const baseCls = "text-sm font-medium transition-colors";
  const activeCls =
    "text-white cursor-default pointer-events-none relative after:absolute after:-bottom-2 after:left-0 after:h-[2px] after:w-full after:bg-[#8B0000]";
  const linkCls = "text-gray-300 hover:text-white";

  return (
    <header className="sticky top-0 z-50 bg-[#0B0F16]/90 backdrop-blur-md border-b border-gray-800">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/logo.png"
            alt="Urban General Store"
            width={40}
            height={40}
            className="w-10 h-10 object-contain"
            priority
          />
          <span className="text-white font-bold text-lg">
            Urban General Store
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navItems.map(item => {
            const active = isActive(pathname, item.href, item.match);
            return active ? (
              <span
                key={item.href}
                aria-current="page"
                className={`${baseCls} ${activeCls}`}
              >
                {item.name}
              </span>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                scroll={false}
                prefetch={false}
                className={`${baseCls} ${linkCls}`}
              >
                {item.name}
              </Link>
            );
          })}

          {/* Always show Admin tab (middleware will protect it) */}
          {isActive(pathname, "/admin", "startsWith") ? (
            <span
              aria-current="page"
              className={`${baseCls} ${activeCls}`}
            >
              Admin
            </span>
          ) : (
            <Link
              href="/admin"
              className={`${baseCls} ${linkCls}`}
            >
              Admin
            </Link>
          )}

          {/* Login link: always points to /login?next=/admin */}
          {isActive(pathname, "/login", "startsWith") ? (
            <span
              aria-current="page"
              className={`${baseCls} ${activeCls}`}
            >
              Login
            </span>
          ) : (
            <Link
              href="/login?next=/admin"
              className={`${baseCls} ${linkCls}`}
              prefetch={false}
            >
              Login
            </Link>
          )}
        </nav>

        {/* Mobile toggle... (unchanged) */}
        {/* ... */}
      </div>
      {/* Mobile drawer... (unchanged) */}
    </header>
  );
}
