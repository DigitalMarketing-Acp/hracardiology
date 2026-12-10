import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { getService, services } from "@/lib/services";
import { site } from "@/lib/site";
import { usePageMeta } from "@/lib/seo";
import { Arrow, Btn, Check, EcgLine, EmergencyNote, Heading, IconTile, Phone, Reveal } from "@/components/ui";
import { Breadcrumb, CtaBand, Faq } from "@/components/blocks";
import NotFound from "./NotFound";

/** Renders text with inline internal links written as [anchor text](/page-slug). */
function RichText({ text }: { text: string }) {
  const parts = text.split(/\[([^\]]+)\]\((\/[^)]+)\)/g);
  return (
    <>
      {parts.map((part, i) =>
        i % 3 === 0 ? (
          part
        ) : i % 3 === 1 ? (
          <Link key={i} to={parts[i + 1]} className="font-bold text-navy underline underline-offset-4 hover:no-underline">{part}</Link>
        ) : null,
      )}
    </>
  );
}

export default function ServiceDetail() {
  const { slug = "" } = useParams();
  const s = getService(slug);
  const jsonLd = useMemo(
    () =>
      s
        ? [
            ...(s.faqs.length
              ? [
                  {
                    "@context": "https://schema.org",
                    "@type": "FAQPage",
                    mainEntity: s.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
                  },
                ]
              : []),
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
  usePageMeta(s ? (s.seoTitle ?? s.title) : "Page not found", s ? s.seoDescription : "This page could not be found.", `/${slug}`, jsonLd);
  if (!s) return <NotFound />;

  const others = services.filter((x) => x.slug !== s.slug);

  return (
    <>
      <section aria-labelledby="svc-title" className="on-dark hero-dark relative overflow-hidden text-white">
        <EcgLine className="ecg-draw pointer-events-none absolute inset-x-0 top-1/2 h-16 w-full -translate-y-1/2 text-[#5fd4e3]/30 sm:-left-10 sm:right-auto sm:h-24 sm:w-[120%] sm:text-[#5fd4e3]/45" />
        <div className="wrap relative pb-8 pt-2 sm:pb-12 lg:pb-16">
          <Breadcrumb dark items={[{ label: "Home", to: "/" }, { label: "Services", to: "/services" }, { label: s.title }]} />
          <div className="mt-2 grid items-center gap-5 sm:mt-4 sm:gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-sm font-bold uppercase tracking-[0.12em] text-white/90">
                <span className="beat h-2 w-2 rounded-full bg-[#5fd4e3]" aria-hidden="true" />
                Heart rhythm service
              </p>
              <h1 id="svc-title" className="mt-4 text-[clamp(1.8rem,4.4vw,3.1rem)] leading-tight sm:mt-5 !text-white">{s.title}</h1>
              <p className="mt-3 max-w-xl text-base text-white/85 sm:mt-4 sm:text-[1.2rem]">{s.tagline}</p>
              <div className="mt-5 grid grid-cols-2 gap-2 sm:mt-7 sm:flex sm:gap-3">
                <Btn to="/contact#appointment" variant="light" className="!px-2 !text-sm sm:!px-5 sm:!text-[1.05rem]">Request an Appointment</Btn>
                <Btn href={site.phoneHref} variant="outline-light" className="!px-2 !text-sm sm:!px-5 sm:!text-[1.05rem]"><Phone /> Call {site.phone}</Btn>
              </div>
            </div>
            <img src={s.image} width={1000} height={667} alt={s.imageAlt} fetchPriority="high" className="relative aspect-[16/9] w-full rounded-[20px] border border-white/30 object-cover shadow-[0_20px_40px_rgb(0_0_0/0.3)] sm:aspect-[3/2]" />
          </div>
        </div>
      </section>

      <div className="wrap grid gap-8 py-8 sm:gap-12 sm:py-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-14 lg:py-16">
        <div className="min-w-0 space-y-8 sm:space-y-14">
          <section aria-labelledby="overview">
            <h2 id="overview" className="h2">Overview</h2>
            <div className="mt-3 max-w-prose space-y-3 text-[0.95rem] leading-relaxed sm:mt-4 sm:space-y-4 sm:text-base">{s.overview.map((p, i) => <p key={i}><RichText text={p} /></p>)}</div>
          </section>

          <section aria-labelledby="reasons">
            <h2 id="reasons" className="h2">{s.reasonsTitle}</h2>
            {s.reasonsIntro && <div className="mt-3 max-w-prose space-y-2 text-[0.95rem] leading-relaxed sm:mt-4 sm:text-base">{s.reasonsIntro.map((p, i) => <p key={i}>{p}</p>)}</div>}
            <ul className="mt-4 flex flex-wrap gap-2 sm:mt-5 sm:grid sm:grid-cols-2 sm:gap-3">
              {s.reasons.map((r) => (
                <Reveal as="li" key={r} className="card flex max-w-full items-center gap-1 !rounded-2xl px-2 py-1 text-[0.7rem] leading-snug sm:items-start sm:gap-3 sm:!rounded-[16px] sm:p-4 sm:text-base"><Check className="mt-0.5 hidden h-4 w-4 shrink-0 sm:block text-teal-text sm:mt-1 sm:h-5 sm:w-5" /><span className="sm:hidden">{r.split(/\.\s/)[0].replace(/\.$/, "")}</span><span className="hidden sm:inline">{r}</span></Reveal>
              ))}
            </ul>
            {s.reasonsOutro && <p className="mt-4 max-w-prose text-[0.95rem] leading-relaxed sm:text-base"><RichText text={s.reasonsOutro} /></p>}
          </section>

          <section aria-labelledby="expect">
            <h2 id="expect" className="h2">{s.expectTitle}</h2>
            {s.expectIntro && <p className="mt-4 max-w-prose">{s.expectIntro}</p>}
            <ol className="mt-4 grid grid-cols-2 gap-2 sm:mt-5 sm:block sm:space-y-3">
              {s.expect.map((e, i) => (
                <Reveal as="li" key={i} className="card flex min-w-0 flex-col gap-2 p-3 sm:flex-row sm:gap-4 sm:p-4">
                  <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy text-sm sm:h-9 sm:w-9 sm:text-base font-display font-semibold text-white">{i + 1}</span>
                  {typeof e === "string" ? (
                    <span className="pt-0.5 text-[0.75rem] leading-snug sm:text-base">{e}</span>
                  ) : (
                    <div className="min-w-0">
                      <h3 className="font-sans text-[0.85rem] font-bold leading-tight sm:pt-1 sm:text-lg">{e.name}</h3>
                      <p className="mt-1 text-[0.7rem] leading-snug text-muted sm:text-base">{e.desc}</p>
                    </div>
                  )}
                </Reveal>
              ))}
            </ol>
            {s.expectOutro && <p className="mt-4 max-w-prose text-[0.95rem] leading-relaxed sm:text-base"><RichText text={s.expectOutro} /></p>}
          </section>

          <section aria-labelledby="options">
            <h2 id="options" className="h2">{s.optionsTitle}</h2>
            {s.optionsIntro && <p className="mt-3 max-w-prose text-[0.95rem] leading-relaxed sm:mt-4 sm:text-base">{s.optionsIntro}</p>}
            <ul className="mt-4 grid grid-cols-2 gap-2 sm:mt-5 sm:gap-4">
              {s.options.map((o) => (
                <Reveal as="li" key={o.name} className="card min-w-0 border-t-4 !border-t-teal p-3 sm:p-5">
                  <h3 className="font-sans text-[0.85rem] font-bold leading-tight sm:text-lg">{o.name}</h3>
                  <p className="mt-1 text-[0.7rem] leading-snug text-muted sm:text-base"><RichText text={o.desc} /></p>
                  {o.links && (
                    <ul className="mt-2 space-y-0.5">
                      {o.links.map((l) => (
                        <li key={l.to}>
                          <Link to={l.to} className="inline-flex min-h-[44px] items-center gap-1 text-[0.7rem] font-bold text-navy underline underline-offset-4 hover:no-underline sm:text-base">
                            Learn about {l.label} <Arrow />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </Reveal>
              ))}
            </ul>
            <p className="mt-4 text-base text-muted">
              {s.optionsOutro ?? "Not every option is right for every person. Your specialist will recommend what fits your health and preferences."}
            </p>
          </section>

          {s.faqs.length > 0 && (
            <section aria-labelledby="faq">
              <h2 id="faq" className="h2">Frequently Asked Questions</h2>
              <div className="mt-4 sm:mt-5"><Faq items={s.faqs} /></div>
            </section>
          )}

          {s.living && (
            <section aria-labelledby="living" className="rounded-[16px] bg-mist p-4 sm:p-7">
              <h2 id="living" className="text-2xl">Ongoing Care</h2>
              <div className="mt-3 max-w-prose space-y-3">{[s.living].flat().map((p, i) => <p key={i}><RichText text={p} /></p>)}</div>
              {s.related && (
                <p className="mt-3 flex flex-wrap items-center gap-x-4">
                  {s.related.map((l) => (
                    <Link key={l.to} to={l.to} className="inline-flex min-h-[44px] items-center gap-1 font-bold text-navy underline underline-offset-4 hover:no-underline">
                      Learn about {l.label} <Arrow />
                    </Link>
                  ))}
                </p>
              )}
            </section>
          )}
          <p className="text-sm text-muted">{s.disclaimer ?? "This page is for general information and is not medical advice. Please speak with your physician about your own care."}</p>
        </div>

        <aside aria-label="Related" className="space-y-4 sm:space-y-6 lg:sticky lg:top-24 lg:self-start">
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

      <CtaBand showLocation={false} title={s.ctaTitle ?? `Questions about ${s.title.toLowerCase().replace("(svt)", "(SVT)")}?`} text={s.ctaText ?? "Request an appointment and our team will follow up with you. Submitting a request does not confirm an appointment."} />
    </>
  );
}
export { Heading };
