import { useEffect, useRef, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { site, addressLine, directionsUrl } from "@/lib/site";
import { services } from "@/lib/services";
import { Btn, Phone, Pin, Mail } from "./ui";

function Logo({ className = "h-12" }: { className?: string }) {
  // Original logo, 808x284 – keep intrinsic ratio.
  return (
    <img src="/images/logo.webp" width={808} height={284} alt="Heart Rhythm Associates" className={`${className} w-auto`} />
  );
}

const navLink =
  "inline-flex min-h-[44px] items-center rounded-lg px-3 text-[1.05rem] font-bold text-navy hover:bg-mist aria-[current=page]:bg-mist aria-[current=page]:text-navy-900";

const staticLink = "inline-flex min-h-[44px] cursor-default items-center rounded-lg px-3 text-[1.05rem] font-bold text-navy";

function ChevronDown({ open }: { open: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function ServicesMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); btn.current?.focus(); } };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDown); document.removeEventListener("keydown", onKey); };
  }, [open]);
  const onService = services.some((s) => pathname === `/${s.slug}`) || pathname === "/services";
  return (
    <div
      ref={ref}
      className="relative"
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false); }}
    >
      <button
        ref={btn}
        type="button"
        aria-expanded={open}
        aria-controls="services-menu"
        onClick={() => setOpen((o) => !o)}
        className={`${navLink} gap-1.5 ${onService ? "bg-mist" : ""}`}
      >
        Services <ChevronDown open={open} />
      </button>
      {open && (
        <div id="services-menu" className="card absolute left-0 top-full z-50 mt-2 w-[22rem] p-2">
          <ul>
            <li>
              <Link to="/services" className="flex min-h-[44px] items-center rounded-lg px-3 font-bold text-teal-text hover:bg-mist">
                All services
              </Link>
            </li>
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  to={`/${s.slug}`}
                  aria-current={pathname === `/${s.slug}` ? "page" : undefined}
                  className="flex min-h-[44px] items-center rounded-lg px-3 text-base text-navy hover:bg-mist aria-[current=page]:bg-mist aria-[current=page]:font-bold"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 glass">
      <div className="wrap flex h-[72px] items-center justify-between gap-4">
        <Link to="/" aria-label="Heart Rhythm Associates home" className="shrink-0">
          <Logo className="h-11 lg:h-12" />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          <NavLink to="/" end className={navLink}>Home</NavLink>
          {/* Visible but not clickable for now. To re-enable, use the commented originals:
              <NavLink to="/about" className={navLink}>About Us</NavLink>
              <ServicesMenu />
              <NavLink to="/contact" className={navLink}>Contact</NavLink> */}
          <NavLink to="/about" className={navLink}>About Us</NavLink>
          <ServicesMenu />
          <span className={staticLink}>Contact</span>
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Btn href={site.phoneHref} variant="secondary" className="!px-4">
            <Phone className="h-5 w-5" /> Call Now
          </Btn>
          <Btn to="/contact#appointment" className="!px-4">Request an Appointment</Btn>
        </div>

        <button
          type="button"
          className="flex min-h-[48px] min-w-[48px] items-center justify-center gap-2 rounded-xl border-2 border-navy px-3 font-bold text-navy lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
          <span>{open ? "Close" : "Menu"}</span>
        </button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="max-h-[calc(100dvh-72px-84px)] overflow-y-auto border-t border-line bg-paper lg:hidden"
        >
          <div className="wrap py-4">
            <ul className="space-y-1">
              {[["/", "Home"]].map(([to, label]) => (
                <li key={to}>
                  <NavLink to={to} end className={`${navLink} w-full !min-h-[48px]`}>{label}</NavLink>
                </li>
              ))}
              <li><NavLink to="/about" className={`${navLink} w-full !min-h-[48px]`}>About Us</NavLink></li>
              <li>
                <NavLink to="/services" end className={`${navLink} w-full !min-h-[48px]`}>Services</NavLink>
                <ul className="ml-3 border-l-2 border-line pl-3">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <NavLink to={`/${s.slug}`} className="flex min-h-[44px] items-center rounded-lg px-3 text-base text-navy hover:bg-mist aria-[current=page]:bg-mist aria-[current=page]:font-bold">
                        {s.title}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </li>
              <li><span className={`${staticLink} w-full !min-h-[48px]`}>Contact</span></li>
              {/* Originals (clickable) below:
              <li>
                <NavLink to="/services" end className={`${navLink} w-full !min-h-[48px]`}>Services</NavLink>
                <ul className="ml-3 border-l-2 border-line pl-3">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <NavLink to={`/${s.slug}`} className="flex min-h-[44px] items-center rounded-lg px-3 text-base text-navy hover:bg-mist aria-[current=page]:bg-mist aria-[current=page]:font-bold">
                        {s.title}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </li>
              <li><NavLink to="/contact" className={`${navLink} w-full !min-h-[48px]`}>Contact</NavLink></li> */}
            </ul>
          </div>
        </nav>
      )}
    </header>
  );
}

function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 px-3 pt-2 shadow-[0_-4px_16px_rgb(16_59_92/0.08)] backdrop-blur-sm md:hidden" style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}>
      <div className="grid grid-cols-2 gap-2">
        <Btn href={site.phoneHref} variant="secondary"><Phone /> Call</Btn>
        <Btn to="/contact#appointment">Request Visit</Btn>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="border-t border-line bg-mist">
      <div className="wrap grid gap-6 py-8 sm:gap-10 sm:py-12 md:grid-cols-[1.2fr_1fr_1.2fr] lg:py-14">
        <div>
          <Logo className="h-12" />
          <p className="mt-2 max-w-xs sm:mt-4 text-base text-muted">
            Specialist cardiac electrophysiology care in Greenville, North Carolina.
          </p>
          <ul className="mt-2 flex sm:mt-4 flex-wrap gap-x-5 text-base">
            <li><Link className="inline-flex min-h-[44px] items-center font-bold text-navy underline-offset-4 hover:underline" to="/">Home</Link></li>
            <li><Link className="inline-flex min-h-[44px] items-center font-bold text-navy underline-offset-4 hover:underline" to="/about">About Us</Link></li>
            {/* <li><Link className="inline-flex min-h-[44px] items-center font-bold text-navy underline-offset-4 hover:underline" to="/contact">Contact</Link></li> */}
          </ul>
        </div>

        <nav aria-label="Services">
          <h2 className="font-sans text-base font-bold uppercase tracking-wider text-navy">Services</h2>
          <ul className="mt-2 grid grid-cols-2 gap-x-3 sm:block">
            {services.map((s) => (
              <li key={s.slug}>
                {/* Shown as plain text (not clickable) for now. To re-enable, use:
                    <Link to={`/${s.slug}`} className="... hover:underline">{s.title}</Link> */}
                <span className="inline-flex min-h-[32px] items-center text-sm text-ink sm:min-h-[40px] sm:text-base">
                  {s.title}
                </span>
              </li>
            ))}
          </ul>
        </nav>

        <address className="not-italic">
          <h2 className="font-sans text-base font-bold uppercase tracking-wider text-navy">Contact</h2>
          <ul className="mt-2 space-y-1 text-base">
            <li className="flex gap-3 py-1.5"><Pin className="mt-1 h-5 w-5 shrink-0 text-teal-text" />
              <span>Heart Rhythm Associates<br />{site.address.street}<br />{site.address.city}, {site.address.region} {site.address.postal}<br />
                <a className="font-bold text-navy underline underline-offset-4" href={directionsUrl} target="_blank" rel="noopener noreferrer">Get directions<span className="sr-only"> (opens in a new tab)</span></a>
              </span></li>
            <li><a className="flex min-h-[44px] items-center gap-3 font-bold text-navy hover:underline" href={site.phoneHref}><Phone className="h-5 w-5 shrink-0 text-teal-text" />{site.phone}</a></li>
            <li><a className="flex min-h-[44px] items-center gap-3 break-all text-navy hover:underline" href={`mailto:${site.email}`}><Mail className="h-5 w-5 shrink-0 text-teal-text" />{site.email}</a></li>
          </ul>
        </address>
      </div>
      <div className="border-t border-line">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-4 text-sm text-muted">
          <p>© {new Date().getFullYear()} Heart Rhythm Associates. All rights Sylesh Gunasekaran</p>
          {/* TODO(review): add Privacy Policy / Notice of Privacy Practices links once the practice supplies the approved documents. */}
          <a className="inline-flex min-h-[44px] items-center font-bold text-navy hover:underline" href={site.facebook} target="_blank" rel="noopener noreferrer">
            Facebook<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function Layout() {
  const { pathname, hash } = useLocation();
  const main = useRef<HTMLElement>(null);
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
      main.current?.focus({ preventScroll: true });
    }
  }, [pathname, hash]);

  return (
    <>
      <a href="#main" className="sr-only z-50 rounded-lg bg-navy px-4 py-3 font-bold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to main content
      </a>
      <Header />
      <main id="main" ref={main} tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <Footer />
      <MobileBar />
      <div className="h-[76px] md:hidden" aria-hidden="true" />
    </>
  );
}
export { addressLine };
