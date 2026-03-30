import Link from "next/link";
import ChevronIcon from "./ChevronIcon";
import { Twitter, Facebook, Instagram, Linkedin } from "./SocialIcons";

export default function Footer() {
  return (
    <footer className="bg-[#0E0E0E] w-full pt-16">
      <div className="container mx-auto px-4 max-w-7xl">
        
        {/* Top 4 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16">
          
          {/* Column 1 - Company Info */}
          <div className="flex flex-col">
            <Link href="/" className="mb-8 block">
               <span className="text-white text-3xl font-bold uppercase tracking-widest">
                AUTO<span className="text-[var(--color-primary)]">FIX</span> PRO
              </span>
            </Link>
            <span className="text-[#999] text-sm uppercase tracking-wider mb-2">Call Us Anytime</span>
            <a href="tel:+12345677345" className="text-white font-bold text-xl hover:text-[var(--color-primary)] transition-colors block mb-8">
              +123 4567 7345
            </a>
            
            <span className="text-[#666] text-xs font-bold uppercase tracking-widest mb-3">
              VISIT OUR LOCATION
            </span>
            <p className="text-[#999] text-sm leading-relaxed max-w-[200px]">
              3205 NW 5th Ave, Miami, FL 33127, United States<br />
              Renton, WA 98058-5055
            </p>
          </div>

          {/* Column 2 - Our Services */}
          <div className="flex flex-col">
            <div className="flex items-center gap-3 mb-8">
              <ChevronIcon className="w-8 h-3" />
              <h3 className="text-white font-bold uppercase tracking-widest">OUR SERVICES</h3>
            </div>
            <ul className="flex flex-col gap-4">
              {['Engine Repair Services', 'Tire Change & Repair', 'Car Denting Repair', 'Battery Check & Repair', 'Tire Disc Blade Changing'].map((service, i) => (
                <li key={i}>
                  <Link href="#" className="flex items-center gap-2 text-[#999] hover:text-[var(--color-primary)] transition-colors text-sm group">
                    <span className="text-[var(--color-primary)] opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all">â†’</span>
                    <span className="group-hover:translate-x-1 transition-transform">{service}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Useful Links */}
          <div className="flex flex-col">
            <div className="flex items-center gap-3 mb-8">
              <ChevronIcon className="w-8 h-3" />
              <h3 className="text-white font-bold uppercase tracking-widest">USEFUL LINKS</h3>
            </div>
            <ul className="flex flex-col gap-4">
              {['About AutoFix Pro', 'Membership Details', 'Opening Hours', 'Expert Mechanics', 'Contact Us'].map((link, i) => (
                <li key={i}>
                  <Link href="#" className="flex items-center gap-2 text-[#999] hover:text-[var(--color-primary)] transition-colors text-sm group">
                    <span className="text-[var(--color-primary)] opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all">â†’</span>
                    <span className="group-hover:translate-x-1 transition-transform">{link}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 - Newsletter */}
          <div className="flex flex-col">
            <div className="flex items-center gap-3 mb-8">
              <ChevronIcon className="w-8 h-3" />
              <h3 className="text-white font-bold uppercase tracking-widest">NEWSLETTER</h3>
            </div>
            
            <p className="text-[#999] text-sm mb-6 leading-relaxed">
              Subscribe to our newsletter to receive the latest updates directly in your inbox.
            </p>

            <form className="flex">
              <input 
                type="email" 
                placeholder="EMAIL ADDRESS" 
                className="bg-[#1B1B1B] text-white border-none px-4 py-3 rounded-l w-full text-xs outline-none focus:ring-1 focus:ring-[var(--color-primary)]"
              />
              <button 
                type="submit"
                className="bg-[var(--color-primary)] text-white px-5 py-3 rounded-r text-xs font-bold tracking-wider hover:bg-red-700 transition-colors"
              >
                SUBSCRIBE
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#222] py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          
          <div className="text-[#666] text-xs">
            Â© 2024, AUTOFIX PRO, All rights reserved
          </div>

          <div className="flex items-center gap-3">
             <Link href="#" className="w-8 h-8 rounded-full bg-[#1B1B1B] flex items-center justify-center text-[#999] hover:bg-[var(--color-primary)] hover:text-white transition-colors"><Twitter className="w-4 h-4" /></Link>
             <Link href="#" className="w-8 h-8 rounded-full bg-[#1B1B1B] flex items-center justify-center text-[#999] hover:bg-[var(--color-primary)] hover:text-white transition-colors"><Facebook className="w-4 h-4" /></Link>
             <Link href="#" className="w-8 h-8 rounded-full bg-[#1B1B1B] flex items-center justify-center text-[#999] hover:bg-[var(--color-primary)] hover:text-white transition-colors"><Instagram className="w-4 h-4" /></Link>
             <Link href="#" className="w-8 h-8 rounded-full bg-[#1B1B1B] flex items-center justify-center text-[#999] hover:bg-[var(--color-primary)] hover:text-white transition-colors"><Linkedin className="w-4 h-4" /></Link>
          </div>

          <div className="flex items-center gap-2 text-[#666] text-xs text-center md:text-right flex-wrap justify-center">
            <Link href="#" className="hover:text-[var(--color-primary)] transition-colors">Privacy Policy</Link>
            <span>|</span>
            <Link href="#" className="hover:text-[var(--color-primary)] transition-colors">Terms & Condition</Link>
            <span>|</span>
            <span className="text-[#999]">*Promo T&Cs Apply</span>
          </div>

        </div>

      </div>
    </footer>
  );
}
