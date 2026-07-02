import Link from "next/link";
import NexusMark from "./NexusMark";

export default function Nav() {
  return (
    <header className="border-b border-line">
      <div className="container-page py-5 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <NexusMark size={26} />
          <span className="font-display text-lg text-cream tracking-wide">
            GoldNexMedia
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm text-slate">
          <Link href="/" className="hover:text-gold transition-colors">Home</Link>
          <Link href="/work" className="hover:text-gold transition-colors">Work</Link>
          <Link href="/contact" className="hover:text-gold transition-colors">Contact</Link>
        </nav>

        <Link href="/contact" className="btn-gold text-sm py-2.5 px-5">
          Start a project
        </Link>
      </div>
    </header>
  );
}
