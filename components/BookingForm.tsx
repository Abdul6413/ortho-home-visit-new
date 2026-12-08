"use client";

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { CheckCircle2 } from "lucide-react";
import { TIME_SLOTS } from "@/lib/constants";
import { whatsappHref } from "@/lib/site-config";
import { SERVICE_OPTIONS, validateAppointment, type AppointmentInput, type FormErrors } from "@/lib/validation";
import { trackEvent } from "@/lib/analytics";
import CallButton from "./CallButton";
import WhatsAppIcon from "./WhatsAppIcon";

const EMPTY: AppointmentInput = {
  name: "", phone: "", email: "", location: "", date: "", time: "", service: "", message: "", consent: false, website: "",
};

type Status = "idle" | "success";

function Field({ id, label, optional, error, children }: { id: string; label: string; optional?: boolean; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="label">
        {label}
        {optional && <span className="font-normal text-slate-600"> (optional)</span>}
      </label>
      {children}
      {error && <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm font-medium text-red-700">{error}</p>}
    </div>
  );
}

export default function BookingForm({ defaultService = "" }: { defaultService?: string }) {
  const [values, setValues] = useState<AppointmentInput>({ ...EMPTY, service: defaultService });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [waUrl, setWaUrl] = useState("");
  const [minDate, setMinDate] = useState("");
  const started = useRef(false);
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const d = new Date();
    const local = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
    setMinDate(local.toISOString().slice(0, 10));
  }, []);
  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const next = type === "checkbox" ? (e.target as HTMLInputElement).checked : value;
    setValues((v) => ({ ...v, [name]: next }));
    if (errors[name as keyof AppointmentInput]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const onStart = () => {
    if (started.current) return;
    started.current = true;
    trackEvent("appointment_form_start", { location: "booking_form" });
  };

  const buildMessage = (v: AppointmentInput) =>
    [
      "Hello, I would like to book a home visit.",
      "",
      `Patient name: ${v.name.trim()}`,
      `Mobile: ${v.phone.trim()}`,
      v.email.trim() ? `Email: ${v.email.trim()}` : "",
      `Area / locality: ${v.location.trim()}`,
      `Preferred date: ${v.date}`,
      `Preferred time: ${v.time}`,
      `Service: ${v.service}`,
      `Problem: ${v.message.trim()}`,
    ].filter((l, i, a) => l !== "" || a[i - 1] !== "").join("\n");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (values.website) return; // honeypot
    const found = validateAppointment(values);
    setErrors(found);
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0];
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    const url = whatsappHref(buildMessage(values));
    setWaUrl(url);
    trackEvent("appointment_form_submit", { location: "booking_form" }); // no patient data
    // Must run straight from the click so phone browsers do not block it.
    const win = window.open(url, "_blank", "noopener,noreferrer");
    if (!win) window.location.assign(url);
    setStatus("success");
  };

  if (status === "success") {
    return (
      <div ref={successRef} tabIndex={-1} role="status" className="card border-brand-200 bg-brand-50 text-center outline-none">
        <CheckCircle2 aria-hidden="true" className="mx-auto h-12 w-12 text-brand-600" />
        <h2 className="mt-4 text-2xl font-semibold">Your WhatsApp message is ready</h2>
        <p className="mx-auto mt-2 max-w-md text-slate-700">
          WhatsApp should have opened with your details filled in. <strong>Press Send in WhatsApp</strong> to complete the booking. We will reply to confirm the date, time and fees.
        </p>
        <p className="mt-2 text-sm text-slate-600">If WhatsApp did not open, use the button below, or call us directly.</p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <a href={waUrl || whatsappHref()} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
            <WhatsAppIcon className="h-5 w-5" />
            Open WhatsApp again
          </a>
          <CallButton location="booking_success" />
        </div>
        <button type="button" onClick={() => { setValues(EMPTY); setStatus("idle"); }} className="mt-5 text-sm font-semibold text-brand-700 underline">
          Make another booking
        </button>
      </div>
    );
  }

  const aria = (n: keyof AppointmentInput) => ({
    id: `f-${n}`,
    name: n,
    "aria-invalid": errors[n] ? (true as const) : undefined,
    "aria-describedby": errors[n] ? `f-${n}-error` : undefined,
  });

  return (
    <form onSubmit={onSubmit} onFocus={onStart} noValidate className="card space-y-5" aria-label="Book a home visit on WhatsApp">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="f-name" label="Patient name" error={errors.name}>
          <input {...aria("name")} value={values.name} onChange={onChange} type="text" autoComplete="name" className="input" />
        </Field>
        <Field id="f-phone" label="Mobile number" error={errors.phone}>
          <input {...aria("phone")} value={values.phone} onChange={onChange} type="tel" inputMode="tel" autoComplete="tel" placeholder="10-digit mobile number" className="input" />
        </Field>
        <Field id="f-email" label="Email" optional error={errors.email}>
          <input {...aria("email")} value={values.email} onChange={onChange} type="email" autoComplete="email" className="input" />
        </Field>
        <Field id="f-location" label="Location / area" error={errors.location}>
          <input {...aria("location")} value={values.location} onChange={onChange} type="text" autoComplete="off" placeholder="e.g. Sector 62, Noida" className="input" />
        </Field>
        <Field id="f-date" label="Preferred date" error={errors.date}>
          <input {...aria("date")} value={values.date} onChange={onChange} type="date" min={minDate || undefined} className="input" />
        </Field>
        <Field id="f-time" label="Preferred time" error={errors.time}>
          <select {...aria("time")} value={values.time} onChange={onChange} className="input">
            <option value="">Select a time</option>
            {TIME_SLOTS.map((t) => <option key={t}>{t}</option>)}
          </select>
        </Field>
      </div>

      <Field id="f-service" label="Service required" error={errors.service}>
        <select {...aria("service")} value={values.service} onChange={onChange} className="input">
          <option value="">Select a service</option>
          {SERVICE_OPTIONS.map((s) => <option key={s}>{s}</option>)}
        </select>
      </Field>

      <Field id="f-message" label="Short description of the problem" error={errors.message}>
        <textarea {...aria("message")} value={values.message} onChange={onChange} rows={4} maxLength={1000} className="input" />
      </Field>

      {/* Honeypot: hidden from people, tempting for bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="f-website">Website</label>
        <input id="f-website" name="website" type="text" tabIndex={-1} autoComplete="off" value={values.website} onChange={onChange} />
      </div>

      <div>
        <div className="flex items-start gap-3">
          <input {...aria("consent")} type="checkbox" checked={values.consent} onChange={onChange} className="mt-1 h-5 w-5 shrink-0 rounded border-navy-200 accent-brand-600" />
          <label htmlFor="f-consent" className="text-sm leading-relaxed text-slate-700">
            I agree to be contacted about this request and to my details being used to arrange the visit, as described in the{" "}
            <a href="/privacy-policy" className="font-semibold text-brand-700 underline">privacy policy</a>.
          </label>
        </div>
        {errors.consent && <p id="f-consent-error" role="alert" className="mt-1.5 text-sm font-medium text-red-700">{errors.consent}</p>}
      </div>

      <button type="submit" className="btn btn-wa w-full sm:w-auto">
        <WhatsAppIcon className="h-5 w-5" />
        Send booking on WhatsApp
      </button>
      <p className="text-sm text-slate-600">This opens WhatsApp with your details filled in. Press Send there to finish.</p>
      <p className="text-sm text-slate-600">Please do not use this form for emergencies. Call 112 or go to the nearest hospital.</p>
    </form>
  );
}
