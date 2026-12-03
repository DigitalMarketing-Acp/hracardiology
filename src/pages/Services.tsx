import { Link } from "react-router-dom";
import { services } from "@/lib/services";
import { usePageMeta } from "@/lib/seo";
import { Arrow, Btn, EcgLine, EmergencyNote, IconTile, Phone, Reveal } from "@/components/ui";
import { CtaBand } from "@/components/blocks";
import { site } from "@/lib/site";

export default function Services() {
  usePageMeta(
    "Services",
    "Explore heart rhythm services in Greenville, NC: atrial fibrillation, electrophysiology, cardiac monitors, ICDs, pacemakers, palpitations, SVT and the Watchman device.",
    "/services",
  );
  return (
    <>
      <section aria-labelledby="services-h1" className="on-dark hero-dark relative overflow-hidden text-white">
        <EcgLine className="ecg-draw pointer-events-none absolute inset-x-0 top-1/2 h-16 w-full -translate-y-1/2 text-[#5fd4e3]/30 sm:-left-10 sm:right-auto sm:h-24 sm:w-[120%] sm:text-[#5fd4e3]/45" />
        <div className="wrap relative py-8 sm:py-14 lg:py-20">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-sm font-bold uppercase tracking-[0.12em] text-white/90">
            <span className="beat h-2 w-2 rounded-full bg-[#5fd4e3]" aria-hidden="true" />
            Our services
          </p>
          <h1 id="services-h1" className="mt-4 max-w-3xl text-[clamp(1.8rem,4.4vw,3.2rem)] leading-tight sm:mt-6 !text-white">
            Heart rhythm care,{" "}
            <span className="bg-gradient-to-r from-[#8fe3ee] to-white bg-clip-text text-transparent">explained clearly</span>
          </h1>
          <p className="mt-3 max-w-2xl text-base text-white/85 sm:mt-6 sm:text-[1.2rem]">
            Choose a service to read about symptoms, what to expect and the options your specialist may discuss.
            Not sure where to start? Call us or send a request and our team will help.
          </p>
          <div className="mt-5 grid grid-cols-2 gap-2 sm:mt-8 sm:flex sm:gap-3">
            <Btn to="/contact#appointment" variant="light" className="!px-2 !text-sm sm:!px-5 sm:!text-[1.05rem]">Request an Appointment</Btn>
            <Btn href={site.phoneHref} variant="outline-light" className="!px-2 !text-sm sm:!px-5 sm:!text-[1.05rem]"><Phone /> Call {site.phone}</Btn>
          </div>
        </div>
      </section>

      <section aria-label="All services" className="section">
        <div className="wrap">
          <ul className="grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-2">
            {services.map((s, i) => (
              <Reveal as="li" key={s.slug} delay={(i % 2) * 90} className="card group relative min-w-0 overflow-hidden sm:flex">
                <img src={s.image} alt="" loading="lazy" width={1000} height={667} className="h-24 w-full object-cover sm:h-auto sm:w-44 sm:shrink-0" />
                <div className="flex flex-1 flex-col p-3 sm:p-6">
                  <div className="flex items-start gap-2 sm:gap-4">
                    <span className="hidden sm:block"><IconTile name={s.icon} /></span>
                    <h2 className="text-[0.85rem] leading-tight sm:pt-1 sm:text-[1.35rem]">
                      <Link to={`/${s.slug}`} className="after:absolute after:inset-0 focus-visible:after:outline focus-visible:after:outline-[3px] focus-visible:after:outline-offset-[-3px] focus-visible:after:outline-teal">{s.title}</Link>
                    </h2>
                  </div>
                  <p className="mt-2 flex-1 text-[0.65rem] leading-snug text-muted sm:mt-3 sm:text-base">{s.short}</p>
                  <span className="mt-2 inline-flex items-center gap-1 text-[0.7rem] font-bold text-teal-text sm:mt-4 sm:gap-2 sm:text-base">Read more <Arrow className="h-3 w-3 transition-transform group-hover:translate-x-1 sm:h-4 sm:w-4" /></span>
                </div>
              </Reveal>
            ))}
          </ul>
          <EmergencyNote className="mt-6 max-w-3xl sm:mt-10" />
        </div>
      </section>
      <CtaBand title="Not sure which service you need?" text="Tell us about your symptoms and our team will help you take the next step. Submitting a request does not confirm an appointment." />
    </>
  );
}
