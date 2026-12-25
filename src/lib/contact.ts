export const CONTACT_SERVICE_CHOICES = [
  "AI Solution Building & Implementation",
  "Cybersecurity",
  "Software Engineering",
  "Data & Analytics",
  "IT Staff Augmentation",
  "Digital Transformation",
  "Global Partnership",
  "Careers & Talent Application",
] as const;

export type ContactService = (typeof CONTACT_SERVICE_CHOICES)[number];

export const CONTACT_FIELD_LIMITS = {
  fullName: 120,
  email: 254,
  company: 160,
  country: 80,
  details: 5000,
  urlParam: 120,
  honeypot: 200,
} as const;

export const CONTACT_RECIPIENTS = {
  careers: "careers@goodasgoldtech.com",
  partnership: "partnership@goodasgoldtech.com",
  clients: "clients@goodasgoldtech.com",
} as const;

export function isContactService(value: string): value is ContactService {
  return (CONTACT_SERVICE_CHOICES as readonly string[]).includes(value);
}

export function recipientForService(service: string): string {
  if (service === "Careers & Talent Application") {
    return CONTACT_RECIPIENTS.careers;
  }
  if (service === "Global Partnership") {
    return CONTACT_RECIPIENTS.partnership;
  }
  return CONTACT_RECIPIENTS.clients;
}

export function clipUrlParam(value: string | null, max = CONTACT_FIELD_LIMITS.urlParam): string | null {
  if (!value) return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  return trimmed.slice(0, max);
}

export function isEmailConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY?.trim() && process.env.CONTACT_FROM_EMAIL?.trim());
}

export function destinationForService(service: string): string {
  const override = process.env.CONTACT_TO_EMAIL?.trim();
  if (override) return override;
  return recipientForService(service);
}
