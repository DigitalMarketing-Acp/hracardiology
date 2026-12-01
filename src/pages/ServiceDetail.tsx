import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { getService, services } from "@/lib/services";
import { site } from "@/lib/site";
import { usePageMeta } from "@/lib/seo";
import { Btn, Check, EmergencyNote, Heading, IconTile, Phone, Reveal } from "@/components/ui";
import { Breadcrumb, CtaBand, Faq } from "@/components/blocks";
import NotFound from "./NotFound";

export default function ServiceDetail() {
  const { slug = "" } = useParams();
  const s = getService(slug);
  const jsonLd = useMemo(
    () =>
      s
        ? [
            {
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: s.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: site.url + "/" },
                { "@type": "ListItem", position: 2, name: "Services", item: site.url + "/services" },
                { "@type": "ListItem", position: 3, name: s.title, item: `${site.url}/${s.slug}` },
              ],
            },
          ]
        : undefined,
    [s],
  );
  usePageMeta(s ? s.title : "Page not found", s ? s.seoDescription : "This page could not be found.", `/${slug}`, jsonLd);
  if (!s) return <NotFound />;

  const others = services.filter((x) => x.slug !== s.slug);

  return (
    <>
      <section aria-labelledby="svc-title" className="bg-mist">
        <div className="wrap pb-12 pt-4 lg:pb-16">
          <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Services", to: "/services" }, { label: s.title }]} />
          <div className="mt-4 grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
            <div>
              <div className="flex items-center gap-4"><IconTile name={s.icon} /><p className="eyebrow">Heart rhythm service</p></div>
              <h1 id="svc-title" className="mt-5 text-[clamp(2.1rem,4.4vw,3.1rem)]">{s.title}</h1>
              <p className="lead mt-4">{s.tagline}</p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Btn to="/contact#appointment">Request an Appointment</Btn>
                <Btn href={site.phoneHref} variant="secondary"><Phone /> Call {site.phone}</Btn>
              </div>
            </div>
            <img src={s.image} width={1000} height={667} alt={s.imageAlt} fetchPriority="high" className="aspect-[3/2] w-full rounded-[20px] border border-line object-cover shadow-[0_12px_32px_rgb(16_59_92/0.12)]" />
          </div>
        </div>
      </section>

      <div className="wrap grid gap-12 py-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-14 lg:py-16">
        <div className="min-w-0 space-y-14">
          <section aria-labelledby="overview">
            <h2 id="overview" className="h2">Overview</h2>
            <div className="mt-4 max-w-prose space-y-4">{s.overview.map((p, i) => <p key={i}>{p}</p>)}</div>
          </section>

          <section aria-labelledby="reasons">
            <h2 id="reasons" className="h2">{s.reasonsTitle}</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {s.reasons.map((r) => (
                <Reveal as="li" key={r} className="card flex gap-3 p-4 text-base"><Check className="mt-1 h-5 w-5 shrink-0 text-teal-text" />{r}</Reveal>
              ))}
            </ul>
          </section>

          <section aria-labelledby="expect">
            <h2 id="expect" className="h2">{s.expectTitle}</h2>
            {s.expectIntro && <p className="mt-4 max-w-prose">{s.expectIntro}</p>}
            <ol className="mt-5 space-y-3">
              {s.expect.map((e, i) => (
                <Reveal as="li" key={i} className="card flex gap-4 p-4">
                  <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy font-display font-semibold text-white">{i + 1}</span>
                  <span className="pt-0.5 text-base">{e}</span>
                </Reveal>
              ))}
            </ol>
          </section>

          <section aria-labelledby="options">
            <h2 id="options" className="h2">{s.optionsTitle}</h2>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2">
              {s.options.map((o) => (
                <Reveal as="li" key={o.name} className="card border-t-4 !border-t-teal p-5">
                  <h3 className="font-sans text-lg font-bold">{o.name}</h3>
                  <p className="mt-1 text-base text-muted">{o.desc}</p>
                </Reveal>
              ))}
            </ul>
            <p className="mt-4 text-base text-muted">
              Not every option is right for every person. Your specialist will recommend what fits your health and preferences.
            </p>
          </section>

          <section aria-labelledby="faq">
            <h2 id="faq" className="h2">Frequently asked questions</h2>
            <div className="mt-5"><Faq items={s.faqs} /></div>
          </section>

          {s.living && (
            <section aria-labelledby="living" className="rounded-[16px] bg-mist p-7">
              <h2 id="living" className="text-2xl">Ongoing care</h2>
              <p className="mt-3 max-w-prose">{s.living}</p>
            </section>
          )}
          <p className="text-sm text-muted">This page is for general information and is not medical advice. Please speak with your physician about your own care.</p>
        </div>

        <aside aria-label="Related" className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div className="card p-6">
            <h2 className="text-xl">Talk with our team</h2>
            <p className="mt-2 text-base text-muted">Call us or request an appointment online.</p>
            <div className="mt-4 flex flex-col gap-3">
              <Btn to="/contact#appointment">Request an Appointment</Btn>
              <Btn href={site.phoneHref} variant="secondary"><Phone /> {site.phone}</Btn>
            </div>
          </div>
          <nav aria-label="Other services" className="card p-3">
            <h2 className="px-3 pb-1 pt-2 font-sans text-sm font-bold uppercase tracking-widest text-navy">Other services</h2>
            <ul>
              {others.map((o) => (
                <li key={o.slug}><Link to={`/${o.slug}`} className="flex min-h-[44px] items-center rounded-lg px-3 text-base text-navy hover:bg-mist">{o.title}</Link></li>
              ))}
            </ul>
          </nav>
          <EmergencyNote />
        </aside>
      </div>

      <CtaBand showLocation={false} title={`Questions about ${s.title.toLowerCase().replace("(svt)", "(SVT)")}?`} text="Request an appointment and our team will follow up with you. Submitting a request does not confirm an appointment." />
    </>
  );
}
export { Heading };
