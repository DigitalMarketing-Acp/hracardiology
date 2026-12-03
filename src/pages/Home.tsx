import { Link } from "react-router-dom";
import { services } from "@/lib/services";
import { physicians } from "@/lib/physicians";
import { site } from "@/lib/site";
import { clinicJsonLd, usePageMeta } from "@/lib/seo";
import { Arrow, Btn, Check, EcgLine, EmergencyNote, Heading, IconTile, Phone, Reveal } from "@/components/ui";
import { CtaBand } from "@/components/blocks";

const jsonLd = [clinicJsonLd];

const stats = [
  ["2000", "Serving eastern North Carolina since", "Serving since"],
  ["2", "Board-certified electrophysiologists", "Specialist doctors"],
  [String(services.length), "Specialized heart rhythm services", "Heart services"],
  ["Greenville", "North Carolina", "North Carolina"],
];

const trust = ["Board-certified specialists", "Plain-language explanations", "Personalized care plans"];

export default function Home() {
  usePageMeta(
    "Heart Rhythm Associates | Cardiac Electrophysiology in Greenville, NC",
    "Specialist heart rhythm care in Greenville, North Carolina. Learn about our electrophysiologists and services, and request an appointment with Heart Rhythm Associates.",
    "/",
    jsonLd,
  );

  return (
    <>
      {/* Hero */}
      <section aria-labelledby="hero-title" className="on-dark hero-dark relative overflow-hidden text-white">
        <EcgLine className="ecg-draw pointer-events-none absolute inset-x-0 top-1/2 h-16 w-full -translate-y-1/2 text-[#5fd4e3]/30 sm:-left-10 sm:right-auto sm:h-24 sm:w-[120%] sm:text-[#5fd4e3]/45" />
        <div className="wrap relative grid items-center gap-6 pb-24 pt-8 sm:gap-12 sm:pb-28 sm:pt-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pb-36 lg:pt-20">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-sm font-bold uppercase tracking-[0.12em] text-white/90">
              <span className="beat h-2 w-2 rounded-full bg-[#5fd4e3]" aria-hidden="true" />
              Cardiac electrophysiology · Greenville, NC
            </p>
            <h1 id="hero-title" className="mt-4 text-[clamp(1.9rem,5.4vw,4rem)] leading-tight sm:mt-6 !text-white">
              Expert heart rhythm care.{" "}
              <span className="bg-gradient-to-r from-[#8fe3ee] to-white bg-clip-text text-transparent">A more confident tomorrow.</span>
            </h1>
            <p className="mt-3 max-w-xl text-base sm:mt-6 sm:text-[1.2rem] text-white/85">
              Our electrophysiologists focus on the heart's electrical system. We take time to listen, explain your
              options in plain language, and build a care plan around you.
            </p>
            <div className="mt-6 sm:mt-9 grid grid-cols-2 gap-2 sm:flex sm:gap-3">
              <Btn href={site.phoneHref} variant="light" className="!px-2 !text-sm sm:!px-5 sm:!text-[1.05rem]"><Phone /> Call {site.phone}</Btn>
              <Btn href="#services" variant="outline-light" className="!px-2 !text-sm sm:!px-5 sm:!text-[1.05rem]">Explore Our Services</Btn>
            </div>
            <ul className="mt-6 sm:mt-9 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/85 sm:text-base">
              {trust.map((t) => (
                <li key={t} className="flex items-center gap-2"><Check className="h-5 w-5 text-[#5fd4e3]" />{t}</li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <div className="absolute -inset-3 rounded-[32px] bg-gradient-to-br from-white/25 to-transparent blur-sm" aria-hidden="true" />
            <img
              src="/images/team.webp"
              width={670}
              height={377}
              alt="A smiling physician shaking hands with a patient while care team members look on"
              className="relative mx-auto aspect-[16/9] sm:aspect-[4/3] w-full rounded-[28px] border border-white/30 object-cover shadow-[0_30px_60px_rgb(0_0_0/0.35)]"
              fetchPriority="high"
            />
            <div className="card float-slow absolute -bottom-6 left-4 flex items-center gap-3 !bg-white px-5 py-3 text-ink sm:-left-6">
              <span className="beat flex h-11 w-11 items-center justify-center rounded-full bg-mist text-teal-text"><Check className="h-5 w-5" /></span>
              <span className="text-base font-bold leading-tight text-navy">Specialist care<br /><span className="font-normal text-muted">for every heart rhythm</span></span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats strip, overlaps the hero */}
      <section aria-label="Practice at a glance" className="relative z-10 -mt-14 lg:-mt-20">
        <div className="wrap">
          <dl className="card grid grid-cols-4 divide-x divide-line !shadow-[0_20px_50px_rgb(16_59_92/0.15)] hover:!translate-y-0 ">
            {stats.map(([v, l, s]) => (
              <div key={l} className="min-w-0 px-1 py-5 text-center sm:px-4 lg:px-6 lg:py-6">
                <dt className="font-display text-[clamp(0.9rem,3.9vw,2.6rem)] sm:text-[clamp(1.8rem,3.4vw,2.6rem)] font-semibold leading-none text-navy">{v}</dt>
                <dd className="mt-2 text-xs leading-snug text-muted sm:text-base"><span className="sm:hidden">{s}</span><span className="hidden sm:inline">{l}</span></dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Introduction */}
      <section aria-labelledby="intro-title" className="section">
        <div className="wrap grid items-center gap-6 sm:gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <p className="eyebrow mb-3">About the practice</p>
            <h2 id="intro-title" className="h2 !text-[1.5rem] sm:!text-[length:clamp(1.75rem,3.2vw,2.5rem)]">A practice focused on one thing: your heart's rhythm</h2>
            <p className="lead mt-3 text-base sm:mt-5 sm:text-[1.2rem]">
              Heart Rhythm Associates is a specialized practice focused on cardiology and clinical cardiac
              electrophysiology, caring for patients with heart rhythm disorders across eastern North Carolina.
            </p>
            <Link to="/about" className="mt-4 inline-flex min-h-[44px] sm:mt-7 sm:min-h-[48px] items-center gap-2 rounded-xl border-2 border-navy px-5 font-bold text-navy transition hover:bg-navy hover:text-white">
              Learn about our practice <Arrow />
            </Link>
          </div>
          <ul className="grid grid-cols-3 gap-2 sm:block sm:space-y-4">
            {[
              ["Individualized care plans", "We work with you to develop a plan that fits your health and your goals."],
              ["Specialized testing", "Diagnostic tests such as electrophysiology studies and rhythm monitoring help identify heart rhythm disorders and guide treatment."],
              ["Care from start to ongoing support", "From initial diagnosis through treatments such as ablation or device implantation, to ongoing management."],
            ].map(([t, d], i) => (
              <Reveal as="li" key={t} delay={i * 100} className="card flex min-w-0 flex-col items-center gap-2 p-2 text-center sm:flex-row sm:items-start sm:gap-4 sm:border-l-4 sm:!border-l-teal sm:p-5 sm:text-left">
                <span className="sm:mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-navy to-teal text-white"><Check className="h-4 w-4" /></span>
                <div className="min-w-0"><h3 className="break-words font-sans text-[0.7rem] font-bold leading-tight sm:text-lg sm:leading-snug">{t}</h3><p className="mt-1 text-[0.6rem] leading-snug text-muted sm:text-base">{d}</p></div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Services (display only for now: cards are not links) */}
      <section id="services" aria-labelledby="services-title" className="section bg-mist">
        <div className="wrap">
          <Heading id="services-title" center eyebrow="Our services" title="Care for the full range of heart rhythm conditions" intro="From first diagnosis to advanced procedures and long-term follow-up, all under one specialized practice." />
          <ul className="mt-6 grid sm:mt-12 grid-cols-3 gap-2 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {services.map((s, i) => (
              <Reveal as="li" key={s.slug} delay={i * 70} className="card flex min-w-0 flex-col items-center p-2 text-center sm:items-stretch sm:p-6 sm:text-left">
                <IconTile name={s.icon} />
                <h3 className="mt-2 break-words text-[0.7rem] leading-tight hyphens-auto sm:mt-5 sm:text-[1.3rem] sm:leading-snug">{s.title}</h3>
                <p className="mt-1 text-[0.6rem] leading-snug text-muted sm:mt-2 sm:text-base">{s.short}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Specialists */}
      <section aria-labelledby="doctors-title" className="section">
        <div className="wrap">
          <Heading id="doctors-title" eyebrow="Meet our specialists" title="Board-certified electrophysiologists" intro="Two physicians who are dedicated to arrhythmia care, device therapy and research." />
          <div className="mt-6 grid sm:mt-12 grid-cols-2 gap-2 sm:grid-cols-1 sm:gap-6 md:grid-cols-2">
            {physicians.map((p) => (
              <Reveal key={p.id} className="card flex min-w-0 flex-col gap-2 p-2 sm:flex-row sm:gap-5 sm:p-6">
                <img src={p.photo} width={512} height={512} loading="lazy" alt={p.photoAlt} className="aspect-square w-full rounded-2xl object-cover sm:w-40 sm:shrink-0 md:w-36 lg:w-44" />
                <div className="flex min-w-0 flex-1 flex-col">
                  <h3 className="text-[0.85rem] leading-tight sm:text-2xl">{p.name}</h3>
                  <p className="mt-1 text-[0.65rem] leading-tight sm:text-base font-bold text-teal-text">{p.role}</p>
                  <p className="mt-2 flex-1 text-[0.6rem] leading-snug text-muted sm:mt-3 sm:text-base">{p.summary}</p>
                  <Link to={`/about#${p.id}`} className="mt-2 inline-flex min-h-[44px] items-center gap-1 text-[0.65rem] sm:mt-4 sm:gap-2 sm:text-base font-bold text-navy underline-offset-4 hover:underline">
                    Read {p.short}'s profile <Arrow />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Patient journey */}
      <section aria-labelledby="journey-title" className="section border-t border-line bg-white">
        <div className="wrap">
          <Heading id="journey-title" center eyebrow="Your first steps" title="What getting started looks like" />
          <ol className="relative mt-6 grid sm:mt-10 grid-cols-3 gap-2 md:mt-14 md:gap-6">
            <div aria-hidden="true" className="absolute left-[16%] right-[16%] top-[1.125rem] border-t-2 border-dashed border-teal/40 md:top-6" />
            {[
              ["Request a visit", "Send a short request online or call our office. We will follow up to arrange next steps."],
              ["Meet your specialist", "Talk through your symptoms and history. Your specialist may recommend tests to learn more."],
              ["Receive a personalized care plan", "Your specialist explains your options in plain language, so you can decide together."],
            ].map(([t, d], i) => (
              <Reveal as="li" key={t} delay={i * 120} className="relative min-w-0 text-center">
                <span className="relative mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-navy to-teal font-display text-base md:h-12 md:w-12 md:text-xl font-semibold text-white ring-4 md:ring-8 ring-white" aria-hidden="true">{i + 1}</span>
                <h3 className="mt-3 break-words text-[0.75rem] leading-tight md:mt-5 md:text-[1.4rem] md:leading-snug"><span className="sr-only">Step {i + 1}: </span>{t}</h3>
                <p className="mx-auto mt-1 max-w-xs text-[0.62rem] leading-snug md:mt-2 md:text-base text-muted">{d}</p>
              </Reveal>
            ))}
          </ol>
          <EmergencyNote className="mx-auto mt-8 max-w-2xl sm:mt-12 text-center" />
        </div>
      </section>
      {/* Testimonials intentionally omitted until wording and attribution are verified with the practice. */}

      <CtaBand />
    </>
  );
}
