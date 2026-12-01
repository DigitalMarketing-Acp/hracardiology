import { site, directionsUrl, mapEmbedUrl } from "@/lib/site";
import { clinicJsonLd, usePageMeta } from "@/lib/seo";
import { Arrow, Mail, Phone, Pin } from "@/components/ui";
import AppointmentForm from "@/components/AppointmentForm";

const jsonLd = [clinicJsonLd];

export default function Contact() {
  usePageMeta(
    "Contact & Request an Appointment",
    "Contact Heart Rhythm Associates at 2340 Hemby Lane, Suite 100, Greenville, NC 27834. Call 252-317-3030 or send an appointment request.",
    "/contact",
    jsonLd,
  );
  return (
    <>
      <section aria-labelledby="contact-title" className="bg-mist">
        <div className="wrap py-12 lg:py-14">
          <p className="eyebrow mb-4">Contact</p>
          <h1 id="contact-title" className="max-w-3xl text-[clamp(2.1rem,4.4vw,3.2rem)]">Request an appointment</h1>
          <p className="lead mt-4 max-w-2xl">Our team is here to answer your questions and help with your heart care needs.</p>
        </div>
      </section>

      <div className="wrap grid gap-10 py-12 lg:grid-cols-[1fr_1.15fr] lg:gap-14 lg:py-16">
        {/* Details */}
        <div className="min-w-0 space-y-6">
          <ul className="card divide-y divide-line">
            <li>
              <a href={site.phoneHref} className="flex min-h-[44px] items-start gap-4 p-5 hover:bg-mist">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mist text-teal-text"><Phone /></span>
                <span><span className="block text-sm font-bold uppercase tracking-widest text-muted">Call us</span><span className="font-display text-2xl font-semibold text-navy">{site.phone}</span></span>
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="flex min-h-[44px] items-start gap-4 p-5 hover:bg-mist">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mist text-teal-text"><Mail /></span>
                <span className="min-w-0"><span className="block text-sm font-bold uppercase tracking-widest text-muted">Email us</span><span className="break-all font-bold text-navy underline underline-offset-4">{site.email}</span></span>
              </a>
            </li>
            <li className="flex items-start gap-4 p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mist text-teal-text"><Pin /></span>
              <address className="not-italic">
                <span className="block text-sm font-bold uppercase tracking-widest text-muted">Visit our office</span>
                <span className="font-bold text-navy">Heart Rhythm Associates</span><br />
                {site.address.street}<br />{site.address.city}, {site.address.region} {site.address.postal}<br />
                <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-[44px] items-center gap-2 font-bold text-teal-text underline underline-offset-4">
                  Get directions <Arrow /><span className="sr-only">(opens in a new tab)</span>
                </a>
              </address>
            </li>
          </ul>

          <div className="overflow-hidden rounded-[16px] border border-line shadow-[0_1px_2px_rgb(16_59_92/0.06),0_6px_18px_rgb(16_59_92/0.06)]">
            <iframe
              title="Map showing Heart Rhythm Associates, 2340 Hemby Lane, Greenville, NC"
              src={mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-[320px] w-full border-0 sm:h-[380px]"
            />
          </div>
          {/* Office hours and insurance are intentionally not listed: not published on the current site. */}
        </div>

        {/* Form */}
        <section id="appointment" aria-labelledby="form-title" className="card min-w-0 scroll-mt-24 p-6 sm:p-8">
          <h2 id="form-title" className="text-[1.75rem]">Appointment request form</h2>
          <p className="mt-2 mb-6 text-muted">Fields marked <span aria-hidden="true">*</span><span className="sr-only">with an asterisk</span> are required.</p>
          <AppointmentForm />
        </section>
      </div>
    </>
  );
}
