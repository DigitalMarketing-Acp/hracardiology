import { Link } from "react-router-dom";
import type { Service } from "@/lib/services";
import { site, addressLine, directionsUrl } from "@/lib/site";
import { Arrow, Btn, Reveal, EcgLine, IconTile, Phone, Pin } from "./ui";

export function ServiceCard({ s, delay = 0 }: { s: Service; delay?: number }) {
  return (
    <Reveal as="li" delay={delay} className="card group relative flex flex-col p-6">
      <IconTile name={s.icon} />
      <h3 className="mt-5 text-[1.3rem]">
        {/* stretched link makes the whole card clickable while keeping one tab stop */}
        <Link to={`/${s.slug}`} className="after:absolute after:inset-0 after:rounded-[16px] focus-visible:after:outline focus-visible:after:outline-[3px] focus-visible:after:outline-offset-2 focus-visible:after:outline-teal">
          {s.title}
        </Link>
      </h3>
      <p className="mt-2 flex-1 text-base text-muted">{s.short}</p>
      <span className="mt-4 inline-flex items-center gap-2 font-bold text-teal-text">
        Learn more <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </span>
    </Reveal>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="space-y-3">
      {items.map((f) => (
        <details key={f.q} className="card group">
          <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 rounded-[16px] px-5 py-3 font-bold text-navy [&::-webkit-details-marker]:hidden">
            <span>{f.q}</span>
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-teal-text transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
          </summary>
          <p className="px-5 pb-5 text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/** Closing call to action with compact location. */
export function CtaBand({
  title = "Ready to Talk With a Heart Rhythm Specialist?",
  text = "If you are experiencing palpitations, an irregular heartbeat or other heart rhythm concerns, our team is here to help you understand your options. Send us an appointment request and our team will follow up with you. Submitting a request does not confirm an appointment.",
  showLocation = true,
}: { title?: string; text?: string; showLocation?: boolean }) {
  return (
    <section aria-labelledby="cta-title" className="on-dark relative overflow-hidden bg-navy text-white">
      <EcgLine className="pointer-events-none absolute inset-x-0 top-1/2 h-24 w-full -translate-y-1/2 text-white/[0.07]" />
      <div className={`wrap relative grid gap-5 py-8 sm:gap-10 sm:py-14 lg:py-16 ${showLocation ? "lg:grid-cols-[1.3fr_1fr] lg:items-center" : ""}`}>
        <div>
          <h2 id="cta-title" className="h2 !text-white">{title}</h2>
          <p className="mt-2 max-w-xl text-base sm:mt-4 sm:text-lg text-white/85">{text}</p>
          <div className="mt-4 grid grid-cols-2 gap-2 sm:mt-7 sm:flex sm:gap-3">
            <Btn to="/contact#appointment" variant="light" className="!px-2 !text-sm sm:!px-5 sm:!text-[1.05rem]">Request an Appointment</Btn>
            <Btn href={site.phoneHref} variant="outline-light" className="!px-2 !text-sm sm:!px-5 sm:!text-[1.05rem]"><Phone /> Call {site.phone}</Btn>
          </div>
        </div>
        {showLocation && (
          <div className="rounded-2xl border border-white/20 bg-white/5 p-4 sm:p-6">
            <h3 className="font-sans text-sm font-bold uppercase tracking-widest !text-white/80">Our office</h3>
            <p className="mt-3 flex gap-3 text-lg">
              <Pin className="mt-1.5 h-5 w-5 shrink-0" />
              <span>{site.address.street}<br />{site.address.city}, {site.address.region} {site.address.postal}</span>
            </p>
            <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-[44px] items-center gap-2 font-bold underline underline-offset-4">
              Get Directions <Arrow /><span className="sr-only">(opens in a new tab)</span>
            </a>
            <span className="sr-only">{addressLine}</span>
          </div>
        )}
      </div>
    </section>
  );
}

export function Breadcrumb({ items, dark = false }: { items: { label: string; to?: string }[]; dark?: boolean }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm sm:text-base">
      <ol className={`flex flex-wrap items-center gap-x-2 ${dark ? "text-white/80" : "text-muted"}`}>
        {items.map((it, i) => (
          <li key={it.label} className="flex items-center gap-2">
            {it.to ? <Link to={it.to} className={`inline-flex min-h-[44px] items-center font-bold ${dark ? "text-white" : "text-navy"} underline-offset-4 hover:underline`}>{it.label}</Link> : <span aria-current="page">{it.label}</span>}
            {i < items.length - 1 && <span aria-hidden="true">/</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
