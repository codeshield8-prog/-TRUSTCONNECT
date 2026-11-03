"use client";

import { useState, type FormEvent } from "react";
import { Send, CheckCircle2, Loader2 } from "lucide-react";
import { services } from "@/lib/services";

interface FormState {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

const emptyForm: FormState = {
  name: "",
  email: "",
  phone: "",
  service: "",
  message: "",
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^[+]?[\d\s()-]{7,15}$/;

export default function ContactForm() {
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success">(
    "idle",
  );

  const validate = (values: FormState): FormErrors => {
    const next: FormErrors = {};
    if (!values.name.trim()) next.name = "Please enter your name.";
    else if (values.name.trim().length < 2)
      next.name = "Name must be at least 2 characters.";

    if (!values.email.trim()) next.email = "Please enter your email.";
    else if (!emailRegex.test(values.email.trim()))
      next.email = "Please enter a valid email address.";

    if (!values.phone.trim()) next.phone = "Please enter your phone number.";
    else if (!phoneRegex.test(values.phone.trim()))
      next.phone = "Please enter a valid phone number.";

    if (!values.message.trim()) next.message = "Please enter a message.";
    else if (values.message.trim().length < 10)
      next.message = "Message must be at least 10 characters.";

    return next;
  };

  const handleChange = (
    field: keyof FormState,
    value: string,
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setStatus("submitting");
    // No backend is connected. Simulate a client-side submission so the user
    // receives clear feedback and can follow up via phone, email or WhatsApp.
    setTimeout(() => {
      setStatus("success");
      setForm(emptyForm);
    }, 900);
  };

  if (status === "success") {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-[2rem] border border-slate-100 bg-white p-10 text-center shadow-card">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-green-50 text-green-500">
          <CheckCircle2 className="h-9 w-9" />
        </span>
        <h3 className="mt-6 text-2xl font-bold text-brand-dark">
          Thank you for reaching out!
        </h3>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600">
          Your enquiry has been noted. Our team will get back to you shortly. For
          an immediate response, please call or message us on WhatsApp.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-7 rounded-full bg-brand-gradient px-6 py-3 text-sm font-semibold text-white shadow-card transition-transform hover:-translate-y-0.5"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  const inputBase =
    "w-full rounded-xl border bg-white px-4 py-3 text-sm text-brand-dark outline-none transition-colors placeholder:text-slate-400 focus:border-brand-purple focus:ring-2 focus:ring-brand-purple/15";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-[2rem] border border-slate-100 bg-white p-7 shadow-card sm:p-9"
    >
      <h3 className="text-2xl font-bold text-brand-dark">Send an Enquiry</h3>
      <p className="mt-2 text-sm text-slate-600">
        Fill in the form and our team will reach out to you.
      </p>

      <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="sm:col-span-1">
          <label
            htmlFor="name"
            className="mb-1.5 block text-sm font-medium text-brand-dark"
          >
            Full Name <span className="text-brand-orange">*</span>
          </label>
          <input
            id="name"
            type="text"
            value={form.name}
            onChange={(e) => handleChange("name", e.target.value)}
            placeholder="Your name"
            className={`${inputBase} ${
              errors.name ? "border-red-400" : "border-slate-200"
            }`}
            aria-invalid={!!errors.name}
          />
          {errors.name && (
            <p className="mt-1.5 text-xs text-red-500">{errors.name}</p>
          )}
        </div>

        <div className="sm:col-span-1">
          <label
            htmlFor="phone"
            className="mb-1.5 block text-sm font-medium text-brand-dark"
          >
            Phone <span className="text-brand-orange">*</span>
          </label>
          <input
            id="phone"
            type="tel"
            value={form.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            placeholder="+91 XXXXXXXXXX"
            className={`${inputBase} ${
              errors.phone ? "border-red-400" : "border-slate-200"
            }`}
            aria-invalid={!!errors.phone}
          />
          {errors.phone && (
            <p className="mt-1.5 text-xs text-red-500">{errors.phone}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="email"
            className="mb-1.5 block text-sm font-medium text-brand-dark"
          >
            Email <span className="text-brand-orange">*</span>
          </label>
          <input
            id="email"
            type="email"
            value={form.email}
            onChange={(e) => handleChange("email", e.target.value)}
            placeholder="you@company.com"
            className={`${inputBase} ${
              errors.email ? "border-red-400" : "border-slate-200"
            }`}
            aria-invalid={!!errors.email}
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-red-500">{errors.email}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="service"
            className="mb-1.5 block text-sm font-medium text-brand-dark"
          >
            Service of Interest
          </label>
          <select
            id="service"
            value={form.service}
            onChange={(e) => handleChange("service", e.target.value)}
            className={`${inputBase} border-slate-200`}
          >
            <option value="">Select a service (optional)</option>
            {services.map((service) => (
              <option key={service.slug} value={service.name}>
                {service.name}
              </option>
            ))}
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="message"
            className="mb-1.5 block text-sm font-medium text-brand-dark"
          >
            Message <span className="text-brand-orange">*</span>
          </label>
          <textarea
            id="message"
            rows={4}
            value={form.message}
            onChange={(e) => handleChange("message", e.target.value)}
            placeholder="Tell us about your requirements…"
            className={`${inputBase} resize-none ${
              errors.message ? "border-red-400" : "border-slate-200"
            }`}
            aria-invalid={!!errors.message}
          />
          {errors.message && (
            <p className="mt-1.5 text-xs text-red-500">{errors.message}</p>
          )}
        </div>
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-gradient px-6 py-3.5 text-sm font-semibold text-white shadow-card transition-all hover:-translate-y-0.5 hover:shadow-card-hover disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Sending…
          </>
        ) : (
          <>
            <Send className="h-5 w-5" />
            Send Enquiry
          </>
        )}
      </button>
    </form>
  );
}
