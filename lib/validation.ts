/**
 * Enquiry validation — shared by the client form and the server route so the
 * two can never drift apart. No dependency, deliberately: the rules are
 * simple enough that a schema library would be more code than it saves.
 */

export const serviceInterests = [
  "Website development",
  "Software development",
  "Automation & AI",
  "Branding & UI/UX",
  "Digital marketing",
  "Social media",
  "Not sure yet",
] as const;

export const budgetRanges = [
  "Prefer not to say",
  "Under ₹1,00,000",
  "₹1,00,000 – ₹3,00,000",
  "₹3,00,000 – ₹8,00,000",
  "Over ₹8,00,000",
] as const;

export type EnquiryInput = {
  name: string;
  email: string;
  business: string;
  service: string;
  budget: string;
  message: string;
  /** Honeypot — must stay empty. Hidden from humans and from screen readers. */
  website: string;
  /** Milliseconds the form was on screen before submission. */
  elapsed: number;
};

export type FieldErrors = Partial<Record<keyof EnquiryInput, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Submissions faster than this are automated, not human. */
export const MIN_ELAPSED_MS = 2500;

export function validateEnquiry(input: Partial<EnquiryInput>): {
  errors: FieldErrors;
  values: EnquiryInput;
} {
  const values: EnquiryInput = {
    name: (input.name ?? "").trim(),
    email: (input.email ?? "").trim(),
    business: (input.business ?? "").trim(),
    service: (input.service ?? "").trim(),
    budget: (input.budget ?? "").trim(),
    message: (input.message ?? "").trim(),
    website: (input.website ?? "").trim(),
    elapsed: Number(input.elapsed ?? 0),
  };

  const errors: FieldErrors = {};

  if (values.name.length < 2) {
    errors.name = "Please enter your name.";
  } else if (values.name.length > 100) {
    errors.name = "That name is longer than we can store.";
  }

  if (!values.email) {
    errors.email = "Please enter an email address so we can reply.";
  } else if (!EMAIL.test(values.email) || values.email.length > 254) {
    errors.email = "That email address does not look right.";
  }

  if (values.business.length > 120) {
    errors.business = "Please shorten the business name.";
  }

  if (!values.service) {
    errors.service = "Please choose what you would like to talk about.";
  } else if (!serviceInterests.includes(values.service as (typeof serviceInterests)[number])) {
    errors.service = "Please choose one of the listed options.";
  }

  if (values.budget && !budgetRanges.includes(values.budget as (typeof budgetRanges)[number])) {
    errors.budget = "Please choose one of the listed options.";
  }

  if (values.message.length < 20) {
    errors.message = "A sentence or two about the project helps us reply usefully.";
  } else if (values.message.length > 4000) {
    errors.message = "Please keep this under 4,000 characters.";
  }

  return { errors, values };
}

export const hasErrors = (errors: FieldErrors) => Object.keys(errors).length > 0;
