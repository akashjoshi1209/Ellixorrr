"use client";

import { useCallback, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Mail, Phone, Smartphone } from "lucide-react";
import { EyebrowRule } from "@/components/sections/SectionShell";
import { submitEnquiryAction } from "@/actions/auth";
import { FeedbackBanner } from "@/components/ui/FeedbackBanner";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import type { ErrorCode, SuccessCode } from "@/lib/feedback";

const WHATSAPP_NUMBER = "919404044607";
const EMAIL_ADDRESS = "ellixorrr@gmail.com";
const PHONE_NUMBER = "+919404044607";

const SERVICES = ["Websites", "Applications", "Automations", "Custom Solutions"];

function validateForm(
  formData: FormData,
  dict: Dictionary,
): Record<string, string> {
  const errors: Record<string, string> = {};
  const name = (formData.get("name") ?? "").toString().trim();
  const email = (formData.get("email") ?? "").toString().trim();
  const phone = (formData.get("phone") ?? "").toString().trim();
  const business_name = (formData.get("business_name") ?? "").toString().trim();
  const service_type = (formData.get("service_type") ?? "").toString();
  const project_description = (formData.get("project_description") ?? "").toString().trim();

  if (!name) {
    errors.name = dict.contact.form.required;
  } else if (name.length > 100) {
    errors.name = dict.contact.form.required;
  }

  if (!email) {
    errors.email = dict.contact.form.required;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = dict.contact.form.invalidEmail;
  } else if (email.length > 254) {
    errors.email = dict.contact.form.invalidEmail;
  }

  if (phone && phone.length > 30) {
    errors.phone = dict.contact.form.required;
  }

  if (business_name && business_name.length > 100) {
    errors.business_name = dict.contact.form.required;
  }

  if (!service_type || !SERVICES.includes(service_type)) {
    errors.service_type = dict.contact.form.required;
  }

  if (!project_description) {
    errors.project_description = dict.contact.form.required;
  } else if (project_description.length > 5000) {
    errors.project_description = dict.contact.form.required;
  }

  return errors;
}

function ContactMethod({ icon: Icon, label, value, href }: { icon: React.ComponentType<React.SVGProps<SVGSVGElement>>; label: string; value: string; href: string }) {
  return (
    <a
      href={href}
      className="flex flex-col gap-3 p-8 border border-bone/10 bg-charcoal/40 rounded-md transition-colors hover:border-bone/25 hover:bg-charcoal/60"
      target="_blank"
      rel="noopener noreferrer"
    >
      <Icon className="h-5 w-5 text-crimson" aria-hidden="true" />
      <h3 className="text-xl font-display font-semibold tracking-tight">
        {label}
      </h3>
      <p className="text-sm text-bone/60">{value}</p>
    </a>
  );
}

export function ContactCTA({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const searchParams = useSearchParams();
  const error = searchParams.get("error") || undefined;
  const message = searchParams.get("message") || undefined;

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(dict.contact.whatsapp.message)}`;
  const mailtoUrl = `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(dict.contact.email.subject)}`;

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState<ErrorCode | null>(null);
  const [submissionSuccess, setSubmissionSuccess] = useState<SuccessCode | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const clearFieldError = (field: string) => {
    setErrors((prev) => {
      if (!(field in prev)) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (!formRef.current) return;

      const formData = new FormData(formRef.current);
      const fieldErrors = validateForm(formData, dict);
      setErrors(fieldErrors);

      if (Object.keys(fieldErrors).length > 0) {
        return;
      }

      setIsSubmitting(true);
      try {
        const result = await submitEnquiryAction(formData) as { error?: ErrorCode; success?: SuccessCode };
        if (result.error) {
          setSubmissionError(result.error);
        } else if (result.success) {
          setSubmissionSuccess(result.success);
          formRef.current.reset();
          setErrors({});
        }
      } finally {
        setIsSubmitting(false);
      }
    },
    [dict],
  );

  return (
    <section
      id="contact"
      aria-label={dict.contact.eyebrow}
      className="relative overflow-hidden border-t border-bone/[0.06] bg-charcoal"
    >
      <div aria-hidden="true" className="absolute inset-0 forest-glow [--glow-x:20%] [--glow-y:100%]" />
      <div className="relative mx-auto max-w-7xl px-gutter py-28 md:py-40">
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          <ContactMethod
            icon={Smartphone}
            label={dict.contact.whatsapp.label}
            value={dict.contact.whatsapp.number}
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(dict.contact.whatsapp.message)}`}
          />
          <ContactMethod
            icon={Mail}
            label={dict.contact.email.label}
            value={dict.contact.email.address}
            href={`mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(dict.contact.email.subject)}`}
          />
          <ContactMethod
            icon={Phone}
            label={dict.contact.phone.label}
            value={dict.contact.phone.number}
            href={`tel:${PHONE_NUMBER}`}
          />
        </div>

        <div className="mt-14 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-display font-semibold tracking-tight mb-6">
            {dict.contact.title}
          </h2>
          <FeedbackBanner dict={dict} error={null} success={null} />
          <div className="space-y-5">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-xs font-semibold uppercase tracking-[0.18em] text-bone/50 mb-1"
              >
                {dict.contact.form.name.label}
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                className="w-full rounded border px-3 py-2 text-sm focus-visible:border-crimson focus-visible:outline-none transition-colors border-bone/20"
                placeholder={dict.contact.form.name.placeholder}
                aria-required="true"
                defaultValue=""
              />
            </div>
            <div>
              <label
                htmlFor="contact-email"
                className="block text-xs font-semibold uppercase tracking-[0.18em] text-bone/50 mb-1"
              >
                {dict.contact.form.email.label}
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="w-full rounded border px-3 py-2 text-sm focus-visible:border-crimson focus-visible:outline-none transition-colors border-bone/20"
                placeholder={dict.contact.form.email.placeholder}
                aria-required="true"
                defaultValue=""
              />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-phone"
                  className="block text-xs font-semibold uppercase tracking-[0.18em] text-bone/50 mb-1"
                >
                  {dict.contact.form.phone.label}
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  className="w-full rounded border px-3 py-2 text-sm focus-visible:border-crimson focus-visible:outline-none transition-colors border-bone/20"
                  placeholder={dict.contact.form.phone.placeholder}
                  defaultValue=""
                />
              </div>
              <div>
                <label
                  htmlFor="contact-business"
                  className="block text-xs font-semibold uppercase tracking-[0.18em] text-bone/50 mb-1"
                >
                  {dict.contact.form.business.label}
                </label>
                <input
                  id="contact-business"
                  name="business_name"
                  type="text"
                  autoComplete="organization"
                  className="w-full rounded border px-3 py-2 text-sm focus-visible:border-crimson focus-visible:outline-none transition-colors border-bone/20"
                  placeholder={dict.contact.form.business.placeholder}
                  defaultValue=""
                />
              </div>
              <div className="md:col-span-2">
                <label
                  htmlFor="contact-service"
                  className="block text-xs font-semibold uppercase tracking-[0.18em] text-bone/50 mb-1"
                >
                  {dict.contact.form.service.label}
                </label>
                <select
                  id="contact-service"
                  name="service_type"
                  required
                  className="w-full rounded border px-3 py-2 text-sm focus-visible:border-crimson focus-visible:outline-none transition-colors border-bone/20"
                  aria-required="true"
                  defaultValue=""
                >
                  <option value="">{dict.contact.form.service.placeholder}</option>
                  {SERVICES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-2">
                <label
                  htmlFor="contact-description"
                  className="block text-xs font-semibold uppercase tracking-[0.18em] text-bone/50 mb-1"
                >
                  {dict.contact.form.description.label}
                </label>
                <textarea
                  id="contact-description"
                  name="project_description"
                  required
                  rows={5}
                  className="w-full rounded border px-3 py-2 text-sm focus-visible:border-crimson focus-visible:outline-none transition-colors border-bone/20"
                  placeholder={dict.contact.form.description.placeholder}
                  aria-required="true"
                  defaultValue=""
                />
              </div>
            </div>
            <button type="button" className="w-full md:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-bone px-6 py-3 text-sm font-semibold text-charcoal transition-colors duration-200 hover:bg-crimson hover:text-bone focus-visible:bg-crimson focus-visible:text-bone">
              {dict.contact.form.submit}
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 9l3 3m0 0l-3 3m3-3H8" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}