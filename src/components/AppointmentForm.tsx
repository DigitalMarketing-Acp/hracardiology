import { useState, type FormEvent } from "react";
import { site } from "@/lib/site";

/**
 * INTEGRATION NEEDED: no approved form backend exists yet.
 * Set VITE_APPOINTMENT_ENDPOINT to an approved, HIPAA-appropriate endpoint that accepts JSON
 * ({firstName,lastName,email,phone,contactMethod,message}) and returns 2xx on success.
 * Until then the form validates but never claims the request was sent.
 */
const ENDPOINT = import.meta.env.VITE_APPOINTMENT_ENDPOINT as string | undefined;

type Fields = { firstName: string; lastName: string; email: string; phone: string; contactMethod: string; message: string };
const empty: Fields = { firstName: "", lastName: "", email: "", phone: "", contactMethod: "", message: "" };
type Errors = Partial<Record<keyof Fields, string>>;

function validate(v: Fields): Errors {
  const e: Errors = {};
  if (!v.firstName.trim()) e.firstName = "Please enter your first name.";
  if (!v.lastName.trim()) e.lastName = "Please enter your last name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = "Please enter a valid email address, such as name@example.com.";
  if (v.phone.replace(/\D/g, "").length < 10) e.phone = "Please enter a 10-digit phone number.";
  if (!v.contactMethod) e.contactMethod = "Please choose how you would like us to contact you.";
  if (v.message.length > 500) e.message = "Please keep your message under 500 characters.";
  return e;
}

const input =
  "mt-1.5 block min-h-[52px] w-full rounded-xl border-2 border-[#7a93a5] bg-white px-4 py-2.5 text-[1.05rem] text-ink placeholder:text-[#5f7585] aria-[invalid=true]:border-[#b3261e]";

export default function AppointmentForm() {
  const [v, setV] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error" | "unavailable">("idle");
  const set = (k: keyof Fields) => (e: { target: { value: string } }) => setV((p) => ({ ...p, [k]: e.target.value }));

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    const errs = validate(v);
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) {
      setStatus("idle");
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    if (!ENDPOINT) {
      setStatus("unavailable");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(v) });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      setV(empty);
    } catch {
      setStatus("error");
    }
  }

  const err = (k: keyof Fields) => errors[k] && (
    <p id={`e-${k}`} className="mt-1.5 flex gap-2 text-base font-bold text-[#a8201a]">
      <span aria-hidden="true">⚠</span>{errors[k]}
    </p>
  );
  const common = (k: keyof Fields) => ({
    id: `f-${k}`, name: k, value: v[k], onChange: set(k),
    "aria-invalid": errors[k] ? true : undefined, "aria-describedby": errors[k] ? `e-${k}` : undefined,
  });

  if (status === "sent") {
    return (
      <div role="status" className="rounded-2xl border-2 border-teal bg-white p-6">
        <h3 className="text-2xl">Request received</h3>
        <p className="mt-2">Our team will follow up using the contact method you chose. This does not confirm an appointment.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate aria-describedby="form-notes">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="f-firstName" className="font-bold text-navy">First name <span className="text-[#a8201a]" aria-hidden="true">*</span></label>
          <input type="text" autoComplete="given-name" required {...common("firstName")} className={input} />
          {err("firstName")}
        </div>
        <div>
          <label htmlFor="f-lastName" className="font-bold text-navy">Last name <span className="text-[#a8201a]" aria-hidden="true">*</span></label>
          <input type="text" autoComplete="family-name" required {...common("lastName")} className={input} />
          {err("lastName")}
        </div>
        <div>
          <label htmlFor="f-email" className="font-bold text-navy">Email <span className="text-[#a8201a]" aria-hidden="true">*</span></label>
          <input type="email" autoComplete="email" inputMode="email" required {...common("email")} className={input} />
          {err("email")}
        </div>
        <div>
          <label htmlFor="f-phone" className="font-bold text-navy">Phone <span className="text-[#a8201a]" aria-hidden="true">*</span></label>
          <input type="tel" autoComplete="tel" inputMode="tel" required {...common("phone")} className={input} />
          {err("phone")}
        </div>
      </div>

      <fieldset className="mt-5" aria-describedby={errors.contactMethod ? "e-contactMethod" : undefined}>
        <legend className="font-bold text-navy">Preferred contact method <span className="text-[#a8201a]" aria-hidden="true">*</span></legend>
        <div className="mt-2 flex flex-wrap gap-3">
          {[["phone", "Phone call"], ["email", "Email"]].map(([val, label]) => (
            <label key={val} className="flex min-h-[52px] cursor-pointer items-center gap-3 rounded-xl border-2 border-[#7a93a5] bg-white px-4 has-[:checked]:border-navy has-[:checked]:bg-mist has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-teal">
              <input type="radio" name="contactMethod" value={val} checked={v.contactMethod === val} onChange={set("contactMethod")} className="h-5 w-5 accent-[#103b5c]" />
              <span className="text-[1.05rem]">{label}</span>
            </label>
          ))}
        </div>
        {err("contactMethod")}
      </fieldset>

      <div className="mt-5">
        <label htmlFor="f-message" className="font-bold text-navy">Message <span className="font-normal text-muted">(optional)</span></label>
        <textarea rows={4} maxLength={600} {...common("message")} className={`${input} min-h-[120px]`} aria-describedby={`${errors.message ? "e-message " : ""}msg-hint`} />
        <p id="msg-hint" className="mt-1 text-sm text-muted">A short note is fine, for example the best time to reach you.</p>
        {err("message")}
      </div>

      <div id="form-notes" className="mt-6 space-y-2 rounded-xl bg-mist p-4 text-base">
        <p><strong className="text-navy">Please do not include sensitive medical details</strong> such as diagnoses, test results or insurance or Social Security numbers.</p>
        <p>Submitting a request does <strong>not</strong> confirm an appointment. Our team will contact you.</p>
        <p><strong className="text-navy">This form is not for emergencies.</strong> If you think you are having a medical emergency, call 911.</p>
      </div>

      {status === "unavailable" && (
        <div role="alert" className="mt-5 rounded-xl border-2 border-[#b3261e] bg-white p-4">
          <p className="font-bold text-[#a8201a]">Online requests are not available yet, so your details were not sent.</p>
          <p className="mt-1">Please call <a className="font-bold text-navy underline" href={site.phoneHref}>{site.phone}</a> or email <a className="break-all font-bold text-navy underline" href={`mailto:${site.email}`}>{site.email}</a>.</p>
        </div>
      )}
      {status === "error" && (
        <div role="alert" className="mt-5 rounded-xl border-2 border-[#b3261e] bg-white p-4">
          <p className="font-bold text-[#a8201a]">We couldn't send your request.</p>
          <p className="mt-1">Please try again, or call <a className="font-bold text-navy underline" href={site.phoneHref}>{site.phone}</a>.</p>
        </div>
      )}

      <button type="submit" disabled={status === "sending"} className="mt-6 inline-flex min-h-[52px] w-full items-center justify-center rounded-xl bg-navy px-6 text-[1.1rem] font-bold text-white hover:bg-navy-900 disabled:opacity-60 sm:w-auto">
        {status === "sending" ? "Sending…" : "Request an Appointment"}
      </button>
    </form>
  );
}
