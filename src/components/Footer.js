import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-[#0B0F16] border-t border-gray-800">
      {/* Top */}
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Brand + Address */}
        <div className="space-y-3">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/logo.png"           // put your logo in /public/logo.png
              alt="Urban General Store"
              width={40}
              height={40}
              className="w-10 h-10 object-contain"
            />
            <span className="text-white font-bold text-lg">
              Urban General Store
            </span>
          </Link>

          <p className="text-gray-300 text-sm leading-6">
            13-B Johar Town,Lahore
          </p>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href="https://maps.app.goo.gl/uDe4ww9FCXbhU7sF6"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center px-3 py-2 rounded-md text-sm font-semibold bg-[#8B0000] text-white hover:brightness-110"
            >
              Get Directions
            </a>
            <a
              href="https://wa.me/+923494742831"
              target="_wa"
              rel="noreferrer"
              className="inline-flex items-center px-3 py-2 rounded-md text-sm font-semibold bg-gray-900 border border-gray-700 text-gray-200 hover:bg-gray-800"
            >
              WhatsApp
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/" className="text-gray-300 hover:text-white">Home</Link></li>
            <li><Link href="/about" className="text-gray-300 hover:text-white">About</Link></li>
            <li><Link href="/services" className="text-gray-300 hover:text-white">Services</Link></li>
            <li><Link href="/products" className="text-gray-300 hover:text-white">Products</Link></li>
            <li><Link href="/contact" className="text-gray-300 hover:text-white">Contact</Link></li>
          </ul>
        </div>

        {/* Contact & Hours */}
        <div>
          <h4 className="text-white font-semibold mb-3">Contact</h4>
          <div className="text-sm space-y-2 text-gray-300">
            <p><a href="tel:+441234567890" className="hover:text-white">03494742831</a></p>
            <p><a href="mailto:info@example.com" className="hover:text-white">urbangeneralstore13-b@gmail.com</a></p>
          </div>

          <h4 className="text-white font-semibold mt-5 mb-3">Opening Hours</h4>
          <p className="text-sm text-gray-300">
            Open daily — update exact timings here
          </p>
          {/* If you have exact hours later, replace with:
          <ul className="text-sm text-gray-300 space-y-1">
            <li>Mon–Sat: 9:00 AM – 8:00 PM</li>
            <li>Sun: 10:00 AM – 6:00 PM</li>
          </ul>
          */}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <p className="text-gray-400 text-xs">
            © {new Date().getFullYear()} Urban General Store. All rights reserved.
          </p>
          <p className="text-gray-400 text-xs">
           Urban General Store LIMITED · Company No. 16432022
          </p>
        </div>
      </div>
    </footer>
  );
}
