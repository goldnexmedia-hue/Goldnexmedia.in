import Link from "next/link";
import {
  ArrowUpRight,
  Star,
  TrendingUp,
  PenTool,
  Megaphone,
  LayoutTemplate,
} from "lucide-react";
import { projects } from "../data/projects";

const services = [
  {
    icon: Megaphone,
    title: "Brand Strategy",
    copy: "Positioning, messaging, and identity systems that give a brand a reason to be remembered.",
  },
  {
    icon: TrendingUp,
    title: "Performance Marketing",
    copy: "Paid social and search programs built around a single number: revenue per rupee spent.",
  },
  {
    icon: PenTool,
    title: "Content & Social",
    copy: "An always-on content engine that keeps a brand visible between campaigns, not just during them.",
  },
  {
    icon: LayoutTemplate,
    title: "Web & Product Design",
    copy: "Websites and product surfaces designed to convert attention into bookings, demos, and sales.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="container-page pt-24 pb-20 md:pt-32 md:pb-28">
        <p className="eyebrow mb-5">Gurugram · Marketing Agency</p>
        <h1 className="font-display text-4xl md:text-6xl leading-[1.1] text-cream max-w-3xl">
          Marketing that closes the gap between attention and revenue.
        </h1>
        <p className="text-slate mt-6 max-w-xl leading-relaxed">
          GoldNexMedia is a small, senior team based in Sector 51, Gurugram.
          We plan, build, and run the strategy, campaigns, and web work that
          turn visibility into paying customers.
        </p>
        <div className="flex flex-wrap items-center gap-4 mt-10">
          <Link href="/contact" className="btn-gold">
            Start a project <ArrowUpRight size={16} />
          </Link>
          <Link href="/work" className="btn-outline">
            See our work
          </Link>
        </div>

        <div className="flex items-center gap-2 mt-12 text-sm text-slate">
          <div className="flex items-center gap-0.5 text-gold">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={14} fill="#C6A15B" strokeWidth={0} />
            ))}
          </div>
          <span>5.0 rating · 4 Google reviews</span>
        </div>
      </section>

      {/* Services */}
      <section className="border-t border-line">
        <div className="container-page py-20">
          <p className="eyebrow mb-4">What we do</p>
          <h2 className="font-display text-3xl md:text-4xl text-cream max-w-xl">
            Four disciplines, one outcome.
          </h2>

          <div className="mt-14 grid md:grid-cols-2 gap-px bg-line">
            {services.map(({ icon: Icon, title, copy }) => (
              <div key={title} className="bg-ink p-9">
                <Icon size={22} className="text-gold" strokeWidth={1.5} />
                <h3 className="font-display text-xl text-cream mt-5">
                  {title}
                </h3>
                <p className="text-slate text-sm mt-3 leading-relaxed">
                  {copy}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-t border-line">
        <div className="container-page py-20 grid grid-cols-2 md:grid-cols-4 gap-10">
          {[
            ["40+", "Brands guided"],
            ["5.0", "Average client rating"],
            ["3.2x", "Average return on spend"],
            ["6", "Years in Gurugram"],
          ].map(([value, label]) => (
            <div key={label}>
              <p className="font-display text-3xl md:text-4xl text-gold">
                {value}
              </p>
              <p className="text-slate text-sm mt-2">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Work preview */}
      <section className="border-t border-line">
        <div className="container-page py-20">
          <div className="flex items-end justify-between flex-wrap gap-4">
            <div>
              <p className="eyebrow mb-4">Selected work</p>
              <h2 className="font-display text-3xl md:text-4xl text-cream">
                Results we&apos;d put our name on.
              </h2>
            </div>
            <Link
              href="/work"
              className="text-gold text-sm flex items-center gap-1 hover:gap-2 transition-all"
            >
              View all work <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="mt-14 grid md:grid-cols-3 gap-px bg-line">
            {projects.slice(0, 3).map((p) => (
              <article key={p.slug} className="bg-ink p-8 group">
                <p className="eyebrow mb-3">{p.category}</p>
                <h3 className="font-display text-xl text-cream flex items-center gap-2">
                  {p.client}
                  <ArrowUpRight
                    size={16}
                    className="text-gold opacity-0 group-hover:opacity-100 transition-opacity"
                  />
                </h3>
                <p className="text-slate text-sm mt-3 leading-relaxed">
                  {p.summary}
                </p>
                <p className="text-gold text-sm font-medium mt-5">
                  {p.result}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-line">
        <div className="container-page py-24 text-center">
          <p className="eyebrow mb-4">Let&apos;s talk</p>
          <h2 className="font-display text-3xl md:text-5xl text-cream max-w-2xl mx-auto">
            Have a number you&apos;re trying to move? Bring it to us.
          </h2>
          <div className="mt-10">
            <Link href="/contact" className="btn-gold">
              Start a project <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
