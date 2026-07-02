import Link from "next/link";
import { Star, Phone, MapPin } from "lucide-react";
import NexusMark from "./NexusMark";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line mt-32">
      <div className="container-page py-16 grid md:grid-cols-4 gap-12">
        <div>
          <div className="flex items-center gap-2">
            <NexusMark size={28} />
            <span className="font-display text-lg text-cream">GoldNexMedia</span>
          </div>
          <p className="text-slate text-sm mt-4 leading-relaxed max-w-xs">
            A Gurugram-based marketing agency turning attention into revenue
            for ambitious brands.
          </p>
          <div className="flex items-center gap-1 mt-5 text-gold text-sm">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={14} fill="#C6A15B" strokeWidth={0} />
            ))}
            <span className="text-slate ml-2">5.0 · 4 reviews</span>
          </div>
        </div>

        <div>
          <p className="eyebrow mb-4">Navigate</p>
          <ul className="space-y-3 text-sm">
            <li><Link href="/" className="text-slate hover:text-gold transition-colors">Home</Link></li>
            <li><Link href="/work" className="text-slate hover:text-gold transition-colors">Work</Link></li>
            <li><Link href="/contact" className="text-slate hover:text-gold transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-4">Services</p>
          <ul className="space-y-3 text-sm text-slate">
            <li>Brand Strategy</li>
            <li>Performance Marketing</li>
            <li>Content &amp; Social</li>
            <li>Web &amp; Product Design</li>
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-4">Get in touch</p>
          <ul className="space-y-3 text-sm text-slate">
            <li className="flex items-start gap-2">
              <MapPin size={16} className="text-gold mt-0.5 shrink-0" />
              <span>
                Kamla Residency, 206, opp. Park no 2, Sector 51, Gurugram,
                Haryana 122002
              </span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} className="text-gold shrink-0" />
              <a href="tel:+917480960000" className="hover:text-gold transition-colors">
                07480 960000
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-page py-6 flex flex-col md:flex-row justify-between items-center gap-2 text-xs text-slate">
          <p>© {year} GoldNexMedia. All rights reserved.</p>
          <p>Gurugram, India</p>
        </div>
      </div>
    </footer>
  );
}
