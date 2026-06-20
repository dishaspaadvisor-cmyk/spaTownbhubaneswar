"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { SITE } from "../lib/siteConfig";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/offers", label: "Offers" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white backdrop-blur-2xl border-b border-white/10 shadow-none">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex h-28 items-center justify-between">
          
          {/* Logo */}
          <Link href="/" className="flex items-center justify-start h-full">
            <div className="relative h-22 w-48 md:h-20 md:w-60">
              <Image
                src="/logobhu.png"
                alt={SITE.title}
                fill
                priority
                sizes="(max-width: 768px) 192px, 240px"
                className="object-contain object-left"
              />
            </div>
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-medium text-black transition duration-300 hover:text-[#3B1300]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={`tel:${SITE.phoneCall}`}
              className="rounded-full border border-[#3B1300] px-6 py-3 text-sm font-medium text-black transition duration-300 hover:bg-[#3B1300] hover:text-black"
            >
              📞 Call Now
            </a>

            <a
              href={`https://wa.me/${SITE.phoneWhatsApp.replace("+", "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#25D366] px-6 py-3 text-sm font-medium text-black transition duration-300 hover:opacity-90"
            >
              WhatsApp
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-2xl text-black md:hidden"
            aria-label="Toggle Menu"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="border-t border-[#3B1300]/20 bg-[#EFE6D6] md:hidden backdrop-blur-xl">
          <div className="flex flex-col px-6 py-5">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="py-3 font-medium text-[#3B1300] transition hover:text-[#3B1300]"
              >
                {item.label}
              </Link>
            ))}

            <div className="mt-5 flex flex-col gap-3">
              <a
                href={`tel:${SITE.phoneCall}`}
                className="rounded-full border border-[#3B1300] px-5 py-3 text-center font-medium text-[#3B1300] transition hover:bg-[#3B1300] hover:text-black"
              >
                📞 Call Now
              </a>

              <a
                href={`https://wa.me/${SITE.phoneWhatsApp.replace("+", "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#25D366] px-5 py-3 text-center font-medium text-[#3B1300]"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}