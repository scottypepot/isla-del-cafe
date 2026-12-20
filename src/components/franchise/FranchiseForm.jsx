import { useRef, useState } from "react";
import palmTree from "../../assets/palm-tree.png";
import sidebarPhoto from "../../assets/locationsection-homepage.webp";
import PlaceholderNote from "../story/PlaceholderNote.jsx";
import { submitInquiry, isDemoMode } from "../../services/franchiseApi.js";
import {
  budgetOptions,
  timelineOptions,
  spaceOptions,
  experienceOptions,
  sourceOptions,
  franchiseContact,
} from "../data/franchiseData.js";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Common disposable/temporary email providers — a simple, well-known
// signal that an inquiry probably isn't a genuine franchise lead.
const DISPOSABLE_EMAIL_DOMAINS = [
  "mailinator.com",
  "guerrillamail.com",
  "10minutemail.com",
  "tempmail.com",
  "temp-mail.org",
  "yopmail.com",
  "throwawaymail.com",
  "trashmail.com",
  "fakeinbox.com",
  "getnada.com",
];

const PHONE_PATTERN = /^[0-9+()\-.\s]{7,20}$/;

// Order of the fields on screen — used to focus the first invalid one.
const FIELD_ORDER = [
  "fullName",
  "email",
  "phone",
  "preferredLocation",
  "budget",
  "openingTimeline",
  "consent",
];

const INITIAL_FORM = {
  fullName: "",
  email: "",
  phone: "",
  preferredLocation: "",
  budget: "",
  openingTimeline: "",
  hasSpace: "",
  experience: "",
  source: "",
  message: "",
  consent: false,
  website: "", // honeypot — real users never see or fill this
};

function validate(form) {
  const errors = {};

  if (form.fullName.trim().length < 2) {
    errors.fullName = "Enter your full name.";
  }

  if (!EMAIL_PATTERN.test(form.email.trim())) {
    errors.email = "Enter a valid email address (e.g. name@example.com).";
  } else {
    const domain = form.email.trim().split("@")[1]?.toLowerCase();
    if (domain && DISPOSABLE_EMAIL_DOMAINS.includes(domain)) {
      errors.email =
        "Please use a permanent business or personal email, not a temporary one.";
    }
  }

  if (
    !PHONE_PATTERN.test(form.phone.trim()) ||
    form.phone.replace(/\D/g, "").length < 7
  ) {
    errors.phone = "Enter a valid phone number.";
  }

  if (form.preferredLocation.trim().length < 2) {
    errors.preferredLocation = "Tell us your preferred city or area.";
  }

  if (!form.budget) {
    errors.budget = "Choose an estimated investment budget.";
  }

  if (!form.openingTimeline) {
    errors.openingTimeline = "Choose when you hope to open.";
  }

  if (!form.consent) {
    errors.consent =
      "Please confirm that we may contact you about your inquiry.";
  }

  return errors;
}

/* ---------------------------------- */
/* Icons                               */
/* ---------------------------------- */

function UserIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-4 3.5-6 8-6s8 2 8 6" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 4h4l2 5-2.5 1.5a12 12 0 006 6L15 14l5 2v4a2 2 0 01-2 2C9.5 22 2 14.5 2 6a2 2 0 012-2z" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

function WalletIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="6" width="20" height="14" rx="2" />
      <path d="M2 10h20" />
      <circle cx="17" cy="14.5" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

function BriefcaseIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M9 7V5a2 2 0 012-2h2a2 2 0 012 2v2M3 13h18" />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg
      width="12"
      height="8"
      viewBox="0 0 12 8"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M1 1.5L6 6.5L11 1.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BigCheckIcon() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 12.5l5 5L20 6" />
    </svg>
  );
}

/* ---------------------------------- */
/* Section label (numbered)            */
/* ---------------------------------- */

function SectionLabel({ number, title }) {
  return (
    <div className="mb-4 flex items-center gap-2.5">
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-isla-black font-sans text-xs font-bold text-white">
        {number}
      </span>
      <p className="font-sans text-xs font-bold uppercase tracking-[0.15em] text-isla-black/60">
        {title}
      </p>
      <span className="h-px flex-1 bg-isla-black/10" />
    </div>
  );
}

/* ---------------------------------- */
/* Input field with icon               */
/* ---------------------------------- */

function Field({
  label,
  name,
  value,
  onChange,
  error,
  type = "text",
  placeholder,
  icon,
  maxLength,
  autoComplete,
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-wide text-isla-black/70"
      >
        {label}
      </label>
      <div className="relative">
        {icon && (
          <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-isla-black/35">
            {icon}
          </span>
        )}
        <input
          type={type}
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          maxLength={maxLength}
          autoComplete={autoComplete}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={error ? `${name}-error` : undefined}
          className={`w-full rounded-xl border bg-isla-cream/50 py-3.5 font-sans text-sm text-isla-black transition-all duration-200 placeholder:text-isla-black/35 focus:bg-white focus:outline-none focus:ring-4 ${
            icon ? "pl-10 pr-4" : "px-4"
          } ${
            error
              ? "border-red-500 focus:border-red-500 focus:ring-red-500/15"
              : "border-isla-black/10 hover:border-isla-black/25 focus:border-isla-gold focus:ring-isla-gold/20"
          }`}
        />
      </div>
      {error && (
        <p id={`${name}-error`} className="mt-1.5 font-sans text-xs text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}

function SelectField({
  label,
  name,
  value,
  onChange,
  options,
  error,
  icon,
  optional = false,
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-wide text-isla-black/70"
      >
        {label}
        {optional && (
          <span className="ml-1 font-normal normal-case tracking-normal text-isla-black/40">
            (optional)
          </span>
        )}
      </label>
      <div className="relative">
        {icon && (
          <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-isla-black/35">
            {icon}
          </span>
        )}
        <select
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={error ? `${name}-error` : undefined}
          className={`w-full appearance-none rounded-xl border bg-isla-cream/50 py-3.5 pr-10 font-sans text-sm transition-all duration-200 focus:bg-white focus:outline-none focus:ring-4 ${
            icon ? "pl-10" : "pl-4"
          } ${value ? "text-isla-black" : "text-isla-black/45"} ${
            error
              ? "border-red-500 focus:border-red-500 focus:ring-red-500/15"
              : "border-isla-black/10 hover:border-isla-black/25 focus:border-isla-gold focus:ring-isla-gold/20"
          }`}
        >
          <option value="">Select…</option>
          {options.map((option) => (
            <option key={option} value={option} className="text-isla-black">
              {option}
            </option>
          ))}
        </select>
        <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-isla-black/35">
          <ChevronIcon />
        </span>
      </div>
      {error && (
        <p id={`${name}-error`} className="mt-1.5 font-sans text-xs text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}

function FranchiseForm() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");
  // Set the instant a send starts, so a very fast double submit (e.g. a held
  // Enter key) can't send twice before the disabled button has re-rendered.
  const isSendingRef = useRef(false);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSendingRef.current) return;

    // Honeypot: real visitors never see or fill this field. If it's
    // filled, silently pretend the form succeeded instead of tipping
    // off the bot that it got caught.
    if (form.website.trim() !== "") {
      setIsSubmitted(true);
      return;
    }

    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstInvalid = FIELD_ORDER.find((name) => validationErrors[name]);
      if (firstInvalid) document.getElementById(firstInvalid)?.focus();
      return;
    }

    isSendingRef.current = true;
    setIsSubmitting(true);
    setSubmitError("");

    try {
      await submitInquiry({
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        preferredLocation: form.preferredLocation.trim(),
        budget: form.budget,
        openingTimeline: form.openingTimeline,
        hasSpace: form.hasSpace,
        experience: form.experience,
        source: form.source,
        message: form.message.trim(),
        consent: form.consent,
      });
      setIsSubmitted(true);
    } catch {
      setSubmitError(
        "Something went wrong sending your inquiry. Please try again, or contact us directly.",
      );
    } finally {
      isSendingRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Left: branded sidebar */}
      <div className="relative overflow-hidden bg-isla-black px-8 py-10 text-white md:col-span-2 sm:px-10 md:py-12">
        <img
          src={sidebarPhoto}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-isla-black/70 via-isla-black/60 to-isla-black" />
        <img
          src={palmTree}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-8 -right-10 h-48 w-48 rotate-[8deg] object-contain opacity-[0.12]"
        />
        <span className="pointer-events-none absolute -bottom-12 -right-12 h-56 w-56 rounded-full bg-isla-gold/20 blur-3xl" />

        <div className="relative z-10">
          <p className="font-sans text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-isla-gold">
            Isla Del Café
          </p>
          <h2 className="mt-3 font-sans text-3xl font-extrabold uppercase leading-[1.05] sm:text-4xl">
            Franchise With Us
          </h2>
          <p className="mt-5 font-sans text-sm leading-relaxed text-white/75 sm:text-base">
            Bring the Isla Del Café experience to your community. Tell us a bit
            about yourself and we'll take it from there.
          </p>

          <div className="mt-10 border-t border-white/10 pt-6">
            <p className="font-sans text-xs font-semibold uppercase tracking-wide text-white/50">
              Prefer to reach out directly?
            </p>
            <p className="mt-2 font-sans text-sm text-white/85">
              {franchiseContact.email}
            </p>
            <p className="font-sans text-sm text-white/85">
              {franchiseContact.phone}
            </p>
            <PlaceholderNote tone="dark">{franchiseContact.note}</PlaceholderNote>
          </div>
        </div>
      </div>

      {/* Right: form */}
      <div className="bg-white px-8 py-10 md:col-span-3 sm:px-10 md:py-12">
        {isSubmitted ? (
          <div className="flex h-full flex-col items-center justify-center text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-isla-gold text-isla-black">
              <BigCheckIcon />
            </span>
            <h3 className="mt-5 font-sans text-2xl font-extrabold uppercase text-isla-black">
              Thanks for your interest!
            </h3>
            <p className="mt-3 max-w-sm font-sans text-sm text-isla-black/70">
              We've received your franchise inquiry. Our team will review it and
              get back to you soon.
            </p>
            {isDemoMode && (
              <p className="mt-6 max-w-sm border border-dashed border-isla-black/25 px-4 py-3 font-sans text-xs leading-relaxed text-isla-black/60">
                <span className="mr-2 font-semibold uppercase tracking-[0.18em] text-isla-gold-deep">
                  Demo
                </span>
                This inquiry was not actually sent.
              </p>
            )}
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-8"
          >
            {/* Honeypot field — visually hidden from real users, still in the
                tab order for bots that auto-fill every input on the page. */}
            <div
              style={{
                position: "absolute",
                width: "1px",
                height: "1px",
                overflow: "hidden",
                clip: "rect(0 0 0 0)",
              }}
              aria-hidden="true"
            >
              <label htmlFor="website">Website</label>
              <input
                type="text"
                id="website"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={handleChange}
              />
            </div>

            <div>
              <SectionLabel number="1" title="Your Details" />
              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  label="Full Name"
                  name="fullName"
                  value={form.fullName}
                  onChange={handleChange}
                  error={errors.fullName}
                  placeholder="Juan Dela Cruz"
                  icon={<UserIcon />}
                  maxLength={100}
                  autoComplete="name"
                />
                <Field
                  label="Email Address"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  error={errors.email}
                  placeholder="juan@email.com"
                  icon={<MailIcon />}
                  maxLength={254}
                  autoComplete="email"
                />
                <Field
                  label="Phone Number"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  error={errors.phone}
                  placeholder="+63 912 345 6789"
                  icon={<PhoneIcon />}
                  maxLength={20}
                  autoComplete="tel"
                />
                <Field
                  label="Preferred City / Area"
                  name="preferredLocation"
                  value={form.preferredLocation}
                  onChange={handleChange}
                  error={errors.preferredLocation}
                  placeholder="e.g. Mandaue City"
                  icon={<PinIcon />}
                  maxLength={100}
                />
              </div>
            </div>

            <div>
              <SectionLabel number="2" title="Your Plans" />
              <div className="grid gap-5 sm:grid-cols-2">
                <SelectField
                  label="Estimated Investment Budget"
                  name="budget"
                  value={form.budget}
                  onChange={handleChange}
                  options={budgetOptions}
                  error={errors.budget}
                  icon={<WalletIcon />}
                />
                <SelectField
                  label="When Do You Hope to Open?"
                  name="openingTimeline"
                  value={form.openingTimeline}
                  onChange={handleChange}
                  options={timelineOptions}
                  error={errors.openingTimeline}
                  icon={<ClockIcon />}
                />
                <SelectField
                  label="Do You Have a Location?"
                  name="hasSpace"
                  value={form.hasSpace}
                  onChange={handleChange}
                  options={spaceOptions}
                  icon={<PinIcon />}
                  optional
                />
                <SelectField
                  label="Business Experience"
                  name="experience"
                  value={form.experience}
                  onChange={handleChange}
                  options={experienceOptions}
                  icon={<BriefcaseIcon />}
                  optional
                />
              </div>
            </div>

            <div>
              <SectionLabel number="3" title="Tell Us More" />
              <label htmlFor="message" className="sr-only">
                Message (optional)
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                maxLength={2000}
                value={form.message}
                onChange={handleChange}
                placeholder="Anything else you'd like us to know? (optional)"
                className="w-full resize-none rounded-xl border border-isla-black/10 bg-isla-cream/50 px-4 py-3.5 font-sans text-sm text-isla-black transition-all duration-200 placeholder:text-isla-black/35 hover:border-isla-black/25 focus:border-isla-gold focus:bg-white focus:outline-none focus:ring-4 focus:ring-isla-gold/20"
              />
              <div className="mt-5">
                <SelectField
                  label="How Did You Hear About Us?"
                  name="source"
                  value={form.source}
                  onChange={handleChange}
                  options={sourceOptions}
                  optional
                />
              </div>
            </div>

            <div>
              <label className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="consent"
                  name="consent"
                  checked={form.consent}
                  onChange={handleChange}
                  aria-invalid={errors.consent ? "true" : undefined}
                  aria-describedby={errors.consent ? "consent-error" : undefined}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-isla-black"
                />
                <span className="font-sans text-sm text-isla-black/70">
                  I agree that Isla Del Café may contact me about my franchise
                  inquiry using the details above.
                </span>
              </label>
              {errors.consent && (
                <p
                  id="consent-error"
                  className="mt-1.5 font-sans text-xs text-red-500"
                >
                  {errors.consent}
                </p>
              )}
              <PlaceholderNote>
                Owner to provide: a link to the privacy notice explaining how
                inquiry details are used and stored.
              </PlaceholderNote>
            </div>

            {submitError && (
              <p role="alert" className="-mb-4 font-sans text-sm text-red-500">
                {submitError}
              </p>
            )}

            {isDemoMode && (
              <p className="-mb-4 border border-dashed border-isla-black/25 px-4 py-3 font-sans text-xs leading-relaxed text-isla-black/60">
                <span className="mr-2 font-semibold uppercase tracking-[0.18em] text-isla-gold-deep">
                  Demo
                </span>
                Inquiries are not being sent yet: no email or form service is
                connected.
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-full bg-isla-black px-10 py-4 font-sans text-sm font-bold uppercase tracking-[0.15em] text-white transition-all duration-200 hover:bg-isla-gold hover:text-isla-black hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:self-start"
            >
              {isSubmitting ? "Sending…" : "Submit Inquiry"}
            </button>
            <p className="-mt-4 font-sans text-xs text-isla-black/50">
              {franchiseContact.responseTime}
            </p>
          </form>
        )}
      </div>
    </>
  );
}

export default FranchiseForm;
