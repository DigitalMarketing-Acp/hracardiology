import { physicians } from "@/lib/physicians";
import { clinicJsonLd, usePageMeta } from "@/lib/seo";
import { Btn, Check, EcgLine, Heading, Phone, Reveal } from "@/components/ui";
import { CtaBand } from "@/components/blocks";
import { site } from "@/lib/site";

const jsonLd = [clinicJsonLd];

export default function About() {
  usePageMeta(
    "About Us",
    "Heart Rhythm Associates has served eastern North Carolina since 2000. Meet our board-certified electrophysiologists and learn about our approach to heart rhythm care.",
    "/about",
    jsonLd,
  );
  return (
    <>
      {/* Intro */}
      <section aria-labelledby="about-title" className="on-dark hero-dark relative overflow-hidden text-white">
        <EcgLine className="ecg-draw pointer-events-none absolute inset-x-0 top-1/2 h-16 w-full -translate-y-1/2 text-[#5fd4e3]/30 sm:-left-10 sm:right-auto sm:h-24 sm:w-[120%] sm:text-[#5fd4e3]/45" />
        <div className="wrap relative grid items-center gap-6 py-8 sm:gap-12 sm:py-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:py-24">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-sm font-bold uppercase tracking-[0.12em] text-white/90">
              <span className="beat h-2 w-2 rounded-full bg-[#5fd4e3]" aria-hidden="true" />
              About Heart Rhythm Associates
            </p>
            <h1 id="about-title" className="mt-4 text-[clamp(1.8rem,4.8vw,3.4rem)] leading-tight sm:mt-6 !text-white">
              Specialized heart rhythm care,{" "}
              <span className="bg-gradient-to-r from-[#8fe3ee] to-white bg-clip-text text-transparent">rooted in eastern North Carolina</span>
            </h1>
            <p className="mt-3 max-w-xl text-base sm:mt-6 sm:text-[1.2rem] text-white/85">
              We are a specialist cardiology and clinical cardiac electrophysiology practice in Greenville, North
              Carolina, serving patients with heart rhythm disorders since 2000.
            </p>
            <div className="mt-5 grid grid-cols-2 gap-2 sm:mt-8 sm:flex sm:gap-3">
              <Btn href={site.phoneHref} variant="light" className="!px-2 !text-sm sm:!px-5 sm:!text-[1.05rem]"><Phone /> Call {site.phone}</Btn>
              <Btn href="#team-title" variant="outline-light" className="!px-2 !text-sm sm:!px-5 sm:!text-[1.05rem]">Meet our physicians</Btn>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-3 rounded-[32px] bg-gradient-to-br from-white/25 to-transparent blur-sm" aria-hidden="true" />
            <img
              src="/images/about.webp"
              width={2120}
              height={1414}
              alt="A physician and a patient reviewing information together on a tablet in an exam room"
              className="relative mx-auto aspect-[16/9] sm:aspect-[4/3] w-full rounded-[28px] border border-white/30 object-cover shadow-[0_30px_60px_rgb(0_0_0/0.35)]"
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      {/* History */}
      <section aria-labelledby="history-title" className="section bg-mist">
        <div className="wrap grid gap-6 sm:gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <Heading id="history-title" eyebrow="Our story" title="Who we are" />
            <p className="mt-3 text-[0.95rem] leading-relaxed sm:mt-5 sm:text-base">
              Heart Rhythm Associates is a specialized medical practice focused exclusively on cardiology and clinical
              cardiac electrophysiology. We provide comprehensive, personalized care for patients with heart rhythm
              disorders across eastern North Carolina.
            </p>
            <p className="mt-2 text-[0.95rem] leading-relaxed sm:mt-4 sm:text-base">
              The practice has been built on a commitment to advanced treatments and patient-centered care.
            </p>
          </div>
          <ol className="relative grid grid-cols-2 gap-3 sm:block sm:space-y-8 sm:border-l-2 sm:border-line sm:pl-8">
            <li className="relative rounded-xl border border-line bg-white p-3 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0">
              <span aria-hidden="true" className="absolute hidden sm:block -left-[41px] top-1.5 h-4 w-4 rounded-full border-4 border-paper bg-teal ring-2 ring-teal" />
              <p className="font-display text-base sm:text-2xl font-semibold text-navy">December 5, 2000</p>
              <p className="mt-1 text-[0.7rem] leading-snug text-muted sm:text-base">The practice is founded by Dr. David W. Frazier, a board-certified clinical cardiac electrophysiologist.</p>
            </li>
            <li className="relative rounded-xl border border-line bg-white p-3 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0">
              <span aria-hidden="true" className="absolute hidden sm:block -left-[41px] top-1.5 h-4 w-4 rounded-full border-4 border-paper bg-teal ring-2 ring-teal" />
              <p className="font-display text-base sm:text-2xl font-semibold text-navy">July 2019</p>
              <p className="mt-1 text-[0.7rem] leading-snug text-muted sm:text-base">Dr. Gregory S. Harris, M.D., Ph.D., joins the group after completing his fellowship, bringing additional expertise in arrhythmia management and cardiovascular research.</p>
            </li>
          </ol>
        </div>
      </section>

      {/* Mission */}
      <section aria-labelledby="mission-title" className="section border-y border-line bg-white">
        <div className="wrap">
          <Heading id="mission-title" center eyebrow="What guides us" title="Mission, vision and expertise" />
          <div className="mt-6 grid grid-cols-3 gap-2 sm:mt-10 md:gap-6">
            {[
              ["Our Mission", "Deliver exceptional cardiac rhythm care with compassion, trust and clinical excellence for every patient we serve."],
              ["Our Vision", "To be recognized as a trusted leader in heart rhythm management, improving lives through innovation and dedicated care."],
              ["Our Expertise", "Specialized in atrial fibrillation, flutter, pacemakers, ICDs and advanced electrophysiology procedures."],
            ].map(([t, d], i) => (
              <Reveal key={t} delay={i * 100} className="card min-w-0 border-t-4 !border-t-teal p-2 text-center sm:p-7 sm:text-left">
                <span className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-navy to-teal font-display text-base sm:mx-0 sm:h-12 sm:w-12 sm:text-xl font-semibold text-white" aria-hidden="true">{i + 1}</span>
                <h3 className="mt-2 break-words text-[0.75rem] leading-tight sm:mt-4 sm:text-[1.4rem] sm:leading-snug">{t}</h3>
                <p className="mt-1 text-[0.6rem] leading-snug text-muted sm:mt-3 sm:text-base">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Physicians */}
      <section aria-labelledby="team-title" className="section scroll-mt-20">
        <div className="wrap">
          <Heading id="team-title" eyebrow="Our physicians" title="Meet your electrophysiologists" intro="Our physicians are board-certified clinical cardiac electrophysiologists with experience in arrhythmia management, device implantation and ablation procedures." />
          <div className="mt-6 sm:mt-12 space-y-3 md:space-y-10">
            {physicians.map((p) => (
              <div key={p.id} id={p.id}>
              {/* Mobile: compact expandable row */}
              <details className="card group md:hidden">
                <summary className="flex cursor-pointer list-none items-center gap-3 rounded-[16px] p-3 [&::-webkit-details-marker]:hidden">
                  <img src={p.photo} width={512} height={512} loading="lazy" alt={p.photoAlt} className="h-16 w-16 shrink-0 rounded-full object-cover ring-4 ring-mist" />
                  <span className="min-w-0 flex-1">
                    <span className="block font-bold leading-snug text-navy">{p.name}</span>
                    <span className="mt-1.5 inline-block rounded-full border border-line bg-mist px-3 py-0.5 text-sm text-teal-text">{p.role}</span>
                  </span>
                  <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-mist text-navy transition-transform group-open:rotate-90">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6 6 6-6 6" /></svg>
                  </span>
                </summary>
                <div className="border-t border-line px-4 pb-4 pt-3">
                  <div className="space-y-3 text-[0.95rem] leading-relaxed">
                    {p.bio.map((para, i) => <p key={i}>{para}</p>)}
                  </div>
                  <h4 className="mt-4 font-sans text-sm font-bold uppercase tracking-widest text-navy">Certifications and memberships</h4>
                  <ul className="mt-3 space-y-2">
                    {p.credentials.map((c) => (
                      <li key={c} className="flex gap-3 text-base"><Check className="mt-1 h-5 w-5 shrink-0 text-teal-text" />{c}</li>
                    ))}
                  </ul>
                </div>
              </details>

              {/* Tablet / desktop: full card */}
              <Reveal className="card hidden gap-8 p-6 sm:p-8 md:grid lg:grid-cols-[280px_1fr] lg:gap-10">
                <div>
                  <img src={p.photo} width={512} height={512} loading="lazy" alt={p.photoAlt} className="aspect-square w-full max-w-[320px] rounded-2xl object-cover" />
                  <h3 className="mt-5 text-2xl">{p.name}</h3>
                  <p className="mt-1 font-bold text-teal-text">{p.role}</p>
                </div>
                <div>
                  <div className="max-w-prose space-y-4">
                    {p.bio.map((para, i) => <p key={i}>{para}</p>)}
                  </div>
                  <h4 className="mt-7 font-sans text-sm font-bold uppercase tracking-widest text-navy">Certifications and memberships</h4>
                  <ul className="mt-3 space-y-2">
                    {p.credentials.map((c) => (
                      <li key={c} className="flex gap-3 text-base"><Check className="mt-1 h-5 w-5 shrink-0 text-teal-text" />{c}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coordinated care */}
      <section aria-labelledby="care-title" className="section border-t border-line bg-mist">
        <div className="wrap grid gap-5 sm:gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <Heading id="care-title" eyebrow="Our approach" title="Personalized, coordinated care" intro="Heart rhythm conditions look different for every person. Your plan should too." />
          <ul className="grid grid-cols-2 gap-2 sm:gap-4">
            {[
              ["A plan built around you", "We develop individualized care plans, including management of chronic conditions."],
              ["Testing that finds answers", "Diagnostic tests such as electrophysiology studies and rhythm monitoring help identify the cause of symptoms."],
              ["One team, start to finish", "From initial diagnosis through treatments such as ablation or device implantation."],
              ["Support that continues", "Ongoing management and follow-up, including remote monitoring where appropriate."],
            ].map(([t, d]) => (
              <Reveal as="li" key={t} className="card min-w-0 p-3 sm:p-5"><h3 className="font-sans text-[0.8rem] font-bold leading-tight sm:text-lg">{t}</h3><p className="mt-1 text-[0.65rem] leading-snug text-muted sm:text-base">{d}</p></Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand showLocation={false} title="Schedule a consultation" text="Our heart rhythm specialists are ready to evaluate your concerns. Submitting a request does not confirm an appointment." />
    </>
  );
}
