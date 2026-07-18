"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { name: "About", href: "/#about" },
    { name: "Services", href: "/#services" },
    { name: "Portfolio", href: "/#portfolio" },
    { name: "Process", href: "/#process" },
    { name: "Contact", href: "/#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled
          ? "bg-[#3B0A1A]/95 backdrop-blur-md py-3 border-b border-[#C9A24B]/15"
          : "bg-transparent py-6"
        }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Official Logo */}
        <Link href="/" className="group flex items-center">
          <Image
            src="/logov.png"
            alt="Viora Interiors"
            width={90}
            height={90}
            className="object-contain opacity-95 group-hover:opacity-100 transition-opacity"
            priority
          />
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-10">
          {links.map((l) => (
            <Link
              key={l.name}
              href={l.href}
              className="text-[10px] uppercase tracking-[0.3em] text-[#F3E9DC]/60 hover:text-[#C9A24B] transition-colors duration-300"
            >
              {l.name}
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-6">
          <Link
            href="/#contact"
            className="text-[10px] uppercase tracking-[0.3em] text-[#C9A24B] border-b border-[#C9A24B]/40 pb-0.5 hover:border-[#C9A24B] transition-colors"
          >
            Book Consult →
          </Link>
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden text-[#C9A24B]">
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#3B0A1A] border-t border-[#C9A24B]/15 px-6 py-8 space-y-6">
          {links.map((l) => (
            <Link
              key={l.name}
              href={l.href}
              onClick={() => setMobileOpen(false)}
              className="block text-xs uppercase tracking-[0.35em] text-[#F3E9DC]/70 hover:text-[#C9A24B]"
            >
              {l.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
