"use client";

import { CheckCircle2, Copy, Mail, Send } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";

import {
  CONTACT_FIELD_LIMITS,
  CONTACT_SERVICE_CHOICES,
  clipUrlParam,
  recipientForService,
} from "@/lib/contact";

const serviceChoices = CONTACT_SERVICE_CHOICES;

export function ContactForm() {
  const searchParams = useSearchParams();
  const initialRole = clipUrlParam(searchParams.get("role"));
  const initialService = clipUrlParam(searchParams.get("service"));
  const initialIndustry = clipUrlParam(searchParams.get("industry"));

  const defaultTopic = initialRole
    ? "Careers & Talent Application"
    : initialService && (serviceChoices as readonly string[]).includes(initialService)
      ? initialService
      : "AI Solution Building & Implementation";

  const defaultDetails = initialRole
    ? `Applying for: ${initialRole}\n\nRelevant experience & portfolio links:\n`
    : initialIndustry
      ? `Industry sector: ${initialIndustry}\n\nProject goals & timeline:\n`
      : "";

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [country, setCountry] = useState("");
  const [service, setService] = useState(defaultTopic);
  const [details, setDetails] = useState(defaultDetails);
  const [website, setWebsite] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [delivered, setDelivered] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const recipientEmail = recipientForService(service);

  const composeBody = () =>
    [
      `Name: ${fullName.trim()}`,
      `Work Email: ${email.trim()}`,
      `Company: ${company.trim() || "N/A"}`,
      `Country: ${country.trim() || "N/A"}`,
      `Topic: ${service}`,
      "",
      "Details:",
      details.trim(),
    ].join("\n");

  const mailtoHref = `mailto:${recipientEmail}?subject=${encodeURIComponent(
    `[Good As Gold] ${service} — ${fullName.trim() || "New Inquiry"}`
  )}&body=${encodeURIComponent(composeBody())}`;

  const openMailtoFallback = () => {
    setDelivered(false);
    setSubmitted(true);
    window.location.href = mailtoHref;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          company,
          country,
          service,
          details,
          website,
        }),
      });

      const payload = (await response.json().catch(() => null)) as
        | { ok?: boolean; error?: string; fallback?: boolean }
        | null;

      if (response.ok && payload?.ok) {
        setDelivered(true);
        setSubmitted(true);
        return;
      }

      if (response.status === 400 && payload?.error) {
        setError(payload.error);
        return;
      }

      openMailtoFallback();
    } catch {
      openMailtoFallback();
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`To: ${recipientEmail}\n\n${composeBody()}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="panel-surface relative rounded-[28px] border border-white/10 p-6 sm:p-8"
      aria-label="Project and partnership inquiry form"
    >
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          maxLength={CONTACT_FIELD_LIMITS.honeypot}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="block text-sm text-stone-200">
          <label
            htmlFor="contact-full-name"
            className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-400"
          >
            Full Name *
          </label>
          <input
            id="contact-full-name"
            name="fullName"
            type="text"
            required
            maxLength={CONTACT_FIELD_LIMITS.fullName}
            autoComplete="name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-[#090d12] px-4 py-3 text-white outline-none transition focus:border-[#d7b57a]/70 focus:ring-1 focus:ring-[#d7b57a]/40"
            placeholder="Your full name"
          />
        </div>

        <div className="block text-sm text-stone-200">
          <label
            htmlFor="contact-email"
            className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-400"
          >
            Work Email *
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            maxLength={CONTACT_FIELD_LIMITS.email}
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-[#090d12] px-4 py-3 text-white outline-none transition focus:border-[#d7b57a]/70 focus:ring-1 focus:ring-[#d7b57a]/40"
            placeholder="name@company.com"
          />
        </div>

        <div className="block text-sm text-stone-200">
          <label
            htmlFor="contact-company"
            className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-400"
          >
            Company
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            maxLength={CONTACT_FIELD_LIMITS.company}
            autoComplete="organization"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-[#090d12] px-4 py-3 text-white outline-none transition focus:border-[#d7b57a]/70 focus:ring-1 focus:ring-[#d7b57a]/40"
            placeholder="Company name"
          />
        </div>

        <div className="block text-sm text-stone-200">
          <label
            htmlFor="contact-country"
            className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-400"
          >
            Country
          </label>
          <input
            id="contact-country"
            name="country"
            type="text"
            maxLength={CONTACT_FIELD_LIMITS.country}
            autoComplete="country-name"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-[#090d12] px-4 py-3 text-white outline-none transition focus:border-[#d7b57a]/70 focus:ring-1 focus:ring-[#d7b57a]/40"
            placeholder="Country"
          />
        </div>

        <div className="block text-sm text-stone-200 sm:col-span-2">
          <label
            htmlFor="contact-service"
            className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-400"
          >
            Service Interested In *
          </label>
          <select
            id="contact-service"
            name="service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-[#090d12] px-4 py-3 text-white outline-none transition focus:border-[#d7b57a]/70 focus:ring-1 focus:ring-[#d7b57a]/40"
          >
            {serviceChoices.map((option) => (
              <option key={option} value={option} className="bg-[#090d12] text-white">
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="block text-sm text-stone-200 sm:col-span-2">
          <label
            htmlFor="contact-details"
            className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-400"
          >
            Project Details *
          </label>
          <textarea
            id="contact-details"
            name="details"
            rows={6}
            required
            maxLength={CONTACT_FIELD_LIMITS.details}
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-[#090d12] px-4 py-3 text-white outline-none transition focus:border-[#d7b57a]/70 focus:ring-1 focus:ring-[#d7b57a]/40"
            placeholder="Tell us about your project, goals, timeline, and technical requirements."
          />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button
          id="contact-submit-button"
          type="submit"
          disabled={submitting}
          className="btn-gold-3d inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#d7b57a] px-6 py-3 text-sm font-semibold text-[#0a0b0d] disabled:cursor-wait disabled:opacity-70"
        >
          {submitting ? "Sending…" : "Start the Conversation"} <Send size={16} />
        </button>

        <span className="text-xs text-stone-400">
          Routes directly to <span className="text-[#f4d79b]">{recipientEmail}</span>
        </span>
      </div>

      {error ? (
        <p className="mt-4 text-sm text-red-300" role="alert">
          {error}
        </p>
      ) : null}

      {submitted ? (
        <div
          role="status"
          className="mt-6 rounded-2xl border border-[#d7b57a]/40 bg-[#d7b57a]/10 p-4 text-sm text-stone-200"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[#f4d79b]" />
            <div className="space-y-3">
              {delivered ? (
                <>
                  <p className="font-medium text-white">
                    Your inquiry was sent to {recipientEmail}.
                  </p>
                  <p className="text-xs leading-6 text-stone-300">
                    Our team will follow up using the work email you provided.
                  </p>
                </>
              ) : (
                <>
                  <p className="font-medium text-white">
                    Your inquiry draft is ready for {recipientEmail}.
                  </p>
                  <p className="text-xs leading-6 text-stone-300">
                    If your default email client did not open automatically, use either option below to send immediately.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#d7b57a]/50 bg-[#090d12] px-4 py-2 text-xs font-semibold text-[#f4d79b] transition hover:border-[#d7b57a]"
                    >
                      <Mail size={14} /> Open in Email App
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition hover:border-[#d7b57a]/50"
                    >
                      <Copy size={14} /> {copied ? "Copied to Clipboard" : "Copy Inquiry Details"}
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </form>
  );
}
