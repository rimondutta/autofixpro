"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Mail, Clock, MapPin, Rss, ShoppingCart, Menu, X, Phone } from "lucide-react";
import { Facebook, Twitter, Linkedin, Instagram } from "./SocialIcons";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "PAGES", href: "#", hasDropdown: true },
    { name: "SERVICES", href: "/services", hasDropdown: true },
    { name: "BLOG", href: "#", hasDropdown: true },
    { name: "SHOP", href: "#", hasDropdown: true },
    { name: "CONTACT US", href: "/#contact" },
  ];

  return (
    <header className="w-full z-50 flex flex-col relative top-0 left-0 transition-all duration-300">

      {/* TOP BAR (Hidden on Mobile) */}
      <div className="hidden lg:flex w-full bg-[#050505] text-white text-xs py-3 border-b border-[#222]">
        <div className="container mx-auto px-4 max-w-[1920px] lg:px-8 flex justify-between items-center">

          <div className="flex items-center">
            <div className="flex items-center gap-2 hover:text-[var(--color-primary)] transition-colors cursor-pointer pr-4 border-r border-[#333]">
              <Mail className="w-3.5 h-3.5 text-[var(--color-primary)]" />
              <span className="font-medium">test@email.com</span>
            </div>
            <div className="flex items-center gap-2 px-4 border-r border-[#333]">
              <Clock className="w-3.5 h-3.5 text-[var(--color-primary)]" />
              <span className="font-medium">8.00am - 10.00pm</span>
            </div>
            <div className="flex items-center gap-2 pl-4">
              <MapPin className="w-3.5 h-3.5 text-[var(--color-primary)]" />
              <span className="font-medium">3205 NW 5th Ave, Miami, FL 33127, United States</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Link href="#" className="flex items-center justify-center text-white hover:text-[var(--color-primary)] transition-colors"><Facebook className="w-3.5 h-3.5" /></Link>
            <Link href="#" className="flex items-center justify-center text-white hover:text-[var(--color-primary)] transition-colors"><Twitter className="w-3.5 h-3.5" /></Link>
            <Link href="#" className="flex items-center justify-center text-white hover:text-[var(--color-primary)] transition-colors"><Linkedin className="w-3.5 h-3.5" /></Link>
            <Link href="#" className="flex items-center justify-center text-white hover:text-[var(--color-primary)] transition-colors"><Instagram className="w-3.5 h-3.5" /></Link>
            <Link href="#" className="flex items-center justify-center text-white hover:text-[var(--color-primary)] transition-colors"><Rss className="w-3.5 h-3.5" /></Link>
          </div>

        </div>
      </div>

      {/* MAIN NAV ROW (Sticky) */}
      <nav className={`w-full transition-all duration-300 ${isScrolled ? "fixed top-0 bg-[#050505] shadow-2xl" : "bg-black sticky top-0 border-b border-[#222]"
        }`}
      >
        <div className="flex justify-between items-stretch pl-4 md:pl-8 max-w-[1920px] mx-auto h-[80px]">

          {/* Logo */}
          <Link href="/" className="flex items-center mr-8">
            <span className="text-white text-3xl font-bold uppercase tracking-widest whitespace-nowrap flex items-center gap-2">
              AUTO<span className="text-[var(--color-primary)]">FIX</span> PRO
            </span>
          </Link>

          <div className="flex items-stretch justify-end flex-1">
            {/* Desktop Nav Links */}
            <div className="hidden lg:flex items-center justify-center gap-8 mr-8">
              {/* HOME custom link with line */}
              <Link href="/" className="flex items-center gap-2 text-[var(--color-primary)] text-[12px] font-bold uppercase tracking-wider relative group py-2">
                <span className="w-6 h-[1px] bg-[var(--color-primary)] group-hover:w-10 transition-all"></span>
                HOME
              </Link>

              {navLinks.map((link, index) => (
                <Link
                  key={index}
                  href={link.href}
                  className="text-white font-bold text-[12px] uppercase tracking-wider hover:text-[var(--color-primary)] py-2 transition-colors flex items-center gap-1"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Shopping Cart */}
            <div className="hidden lg:flex items-center justify-center mr-8 pr-8 border-r border-[#333]">
              <button className="relative text-white hover:text-[var(--color-primary)] transition-colors mt-2">
                <ShoppingCart className="w-5 h-5" />
                <span className="absolute -top-3 -right-3 bg-[var(--color-primary)] text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border border-black shadow">
                  0
                </span>
              </button>
            </div>

            {/* Need Help Phone */}
            <div className="hidden sm:flex items-center gap-3 mr-6 lg:mr-8">
              <div className="w-10 h-10 rounded-full bg-[#D70006] flex items-center justify-center text-white shadow-lg shadow-[#D70006]/30">
                <Phone className="w-4 h-4" />
              </div>
              <div className="flex flex-col justify-center leading-tight">
                <span className="text-[11px] text-white font-medium uppercase">Need Help</span>
                <a href="tel:+17869881966" className="text-white font-black text-sm hover:text-[var(--color-primary)] transition-colors">
                  +17869881966
                </a>
              </div>
            </div>

            {/* Red Hamburger Block */}
            <button
              className="bg-[#D70006] hover:bg-[#b00005] transition-colors w-[60px] lg:w-[80px] lg:hidden h-full flex items-center justify-center text-white flex-shrink-0"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
            </button>
          </div>

        </div>
      </nav>

      {/* Mobile Menu dropdown */}
      {mobileMenuOpen && (
        <div className="absolute top-[100%] left-0 w-full bg-[#050505] z-40 p-6 flex flex-col gap-4 border-t border-[#333]">
          {[{ name: "HOME", href: "/" }, ...navLinks].map((link, index) => (
            <Link
              key={index}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-white font-bold text-lg uppercase border-b border-[#222] pb-4 hover:text-[var(--color-primary)] transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}

    </header>
  );
}
