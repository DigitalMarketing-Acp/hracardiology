import { Link } from "react-router-dom";
import { services } from "@/lib/services";
import { usePageMeta } from "@/lib/seo";
import { Arrow, Btn, EmergencyNote, IconTile, Phone, Reveal } from "@/components/ui";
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
      <section aria-labelledby="services-h1" className="bg-mist">
        <div className="wrap py-12 lg:py-16">
          <p className="eyebrow mb-4">Services</p>
          <h1 id="services-h1" className="max-w-3xl text-[clamp(2.1rem,4.4vw,3.2rem)]">Heart rhythm care, explained clearly</h1>
          <p className="lead mt-5 max-w-2xl">
            Choose a service to read about symptoms, what to expect and the options your specialist may discuss.
            Not sure where to start? Call us or send a request and our team will help.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Btn to="/contact#appointment">Request an Appointment</Btn>
            <Btn href={site.phoneHref} variant="secondary"><Phone /> Call {site.phone}</Btn>
          </div>
        </div>
      </section>

      <section aria-label="All services" className="section">
        <div className="wrap">
          <ul className="grid gap-6 md:grid-cols-2">
            {services.map((s, i) => (
              <Reveal as="li" key={s.slug} delay={(i % 2) * 90} className="card group relative overflow-hidden sm:flex">
                <img src={s.image} alt="" loading="lazy" width={1000} height={667} className="h-48 w-full object-cover sm:h-auto sm:w-44 sm:shrink-0" />
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start gap-4">
                    <IconTile name={s.icon} />
                    <h2 className="pt-1 text-[1.35rem]">
                      <Link to={`/${s.slug}`} className="after:absolute after:inset-0 focus-visible:after:outline focus-visible:after:outline-[3px] focus-visible:after:outline-offset-[-3px] focus-visible:after:outline-teal">{s.title}</Link>
                    </h2>
                  </div>
                  <p className="mt-3 flex-1 text-base text-muted">{s.short}</p>
                  <span className="mt-4 inline-flex items-center gap-2 font-bold text-teal-text">Read more <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
                </div>
              </Reveal>
            ))}
          </ul>
          <EmergencyNote className="mt-10 max-w-3xl" />
        </div>
      </section>
      <CtaBand title="Not sure which service you need?" text="Tell us about your symptoms and our team will help you take the next step. Submitting a request does not confirm an appointment." />
    </>
  );
}
