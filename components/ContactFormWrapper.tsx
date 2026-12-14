"use client";

import { useSearchParams } from "next/navigation";
import { serviceInterests } from "@/lib/validation";
import ContactForm from "./ContactForm";

/**
 * Reads `?service=` so the "Enquire about …" CTA on each service page lands
 * on the form with the right option already chosen. Anything that is not one
 * of the known options is ignored rather than trusted.
 */
export default function ContactFormWrapper() {
  const params = useSearchParams();
  const requested = params.get("service");

  const matched = serviceInterests.find(
    (option) => option.toLowerCase() === requested?.trim().toLowerCase(),
  );

  return <ContactForm defaultService={matched} />;
}
