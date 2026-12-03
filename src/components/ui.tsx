import { Link } from "react-router-dom";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import type { ServiceIcon } from "@/lib/services";

/* ---------- Buttons ---------- */
type Variant = "primary" | "secondary" | "light" | "outline-light";
const base =
  "inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-center text-[1.05rem] font-bold leading-tight transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg motion-reduce:hover:translate-y-0";
const variants: Record<Variant, string> = {
  primary: "bg-gradient-to-r from-navy to-teal-text text-white hover:from-navy-900 hover:to-navy",
  secondary: "border-2 border-navy bg-white text-navy hover:bg-mist",
  light: "bg-white text-navy hover:bg-mist",
  "outline-light": "border-2 border-white/80 text-white hover:bg-white/10",
};

export function Btn({
  to,
  href,
  variant = "primary",
  className = "",
  children,
  ...rest
}: {
  to?: string;
  href?: string;
  variant?: Variant;
  className?: string;
  children: ReactNode;
  target?: string;
  rel?: string;
}) {
  const cls = `${base} ${variants[variant]} ${className}`;
  if (to) return <Link to={to} className={cls}>{children}</Link>;
  return <a href={href} className={cls} {...rest}>{children}</a>;
}

/* ---------- Decorative ECG line (subtle) ---------- */
export function EcgLine({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 600 60"
      preserveAspectRatio="none"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      vectorEffect="non-scaling-stroke"
    >
      <path pathLength={1} d="M0 30h170l12-10 10 10h24l10 22 14-48 12 36 10-10h70l12-10 10 10h246" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/* ---------- Small icons ---------- */
export function Phone({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.2a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
    </svg>
  );
}
export function Arrow({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
export function Check({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}
export function Pin({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0z" /><circle cx="12" cy="10" r="3" />
    </svg>
  );
}
export function Mail({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" />
    </svg>
  );
}

/* ---------- Service icons (consistent 24px stroke set) ---------- */
const iconPaths: Record<ServiceIcon, ReactNode> = {
  afib: <path d="M2 12h4l2-4 3 9 2-12 2.5 7H17l1-2h4" />,
  ep: <><circle cx="12" cy="12" r="9" /><path d="m13 6-4 7h5l-3 5" /></>,
  icm: <><rect x="3" y="9" width="18" height="6" rx="3" /><path d="M7 12h2l1-1.5 1.5 3L13 12h4" /></>,
  icd: <><path d="M12 3 4.5 6v5.5c0 4.3 3 8 7.5 9.5 4.5-1.5 7.5-5.2 7.5-9.5V6z" /><path d="m12.5 8-3 4.5h4l-1 3.5" /></>,
  pacemaker: <><rect x="4" y="7" width="12" height="10" rx="4" /><path d="M16 12h2.5a2.5 2.5 0 0 1 2.5 2.5V19M8 12h4" /></>,
  palpitation: <><path d="M12 20s-8-4.6-8-10.2A4.3 4.3 0 0 1 12 7.5a4.3 4.3 0 0 1 8 2.3C20 15.4 12 20 12 20z" /><path d="M7.5 12h2l1-2 1.5 4 1-2h3" /></>,
  svt: <path d="M2 14h3l1.5-5 2 9 2-9 2 9 2-9 1.5 5H22" />,
  watchman: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4.5" /><path d="M12 3v4.5M12 16.5V21M3 12h4.5M16.5 12H21" /></>,
};
export function ServiceGlyph({ name, className = "h-7 w-7" }: { name: ServiceIcon; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {iconPaths[name]}
    </svg>
  );
}
export function IconTile({ name }: { name: ServiceIcon }) {
  return (
    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-mist text-teal-text">
      <ServiceGlyph name={name} />
    </span>
  );
}

/* ---------- Section heading ---------- */
export function Heading({
  eyebrow, title, intro, center = false, id,
}: { eyebrow?: string; title: string; intro?: ReactNode; center?: boolean; id?: string }) {
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className="eyebrow mb-2 sm:mb-3">{eyebrow}</p>}
      <h2 id={id} className="h2">{title}</h2>
      {intro && <p className="lead mt-3 sm:mt-4">{intro}</p>}
    </div>
  );
}

/* ---------- Emergency notice ---------- */
export function EmergencyNote({ className = "" }: { className?: string }) {
  return (
    <p role="note" className={`rounded-xl border border-line bg-white px-4 py-3 text-base text-muted ${className}`}>
      <strong className="text-navy">In an emergency, call 911.</strong> If you have chest pain, fainting, or severe shortness of breath, do not wait for an appointment.
    </p>
  );
}

/* ---------- Scroll reveal (disabled via CSS for reduced motion) ---------- */
export function Reveal({ children, delay = 0, className = "", as: Tag = "div", id }: { children: ReactNode; delay?: number; className?: string; as?: "div" | "li"; id?: string }) {
  const ref = useRef<HTMLElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) { setOn(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag id={id} ref={ref as never} style={{ "--d": `${delay}ms` } as CSSProperties} className={`reveal ${on ? "in" : ""} ${className}`}>
      {children}
    </Tag>
  );
}
