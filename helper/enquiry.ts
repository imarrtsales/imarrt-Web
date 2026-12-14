// Shared between the contact form (client) and /api/contact (server),
// so both sides agree on the allowed categories and field limits.

export const ENQUIRY_CATEGORIES = [
  "Adults Garments",
  "Children's Wear",
  "Infants Wear",
  "Uniforms",
  "Stocklots",
  "Mixed / Custom",
] as const;

export const ENQUIRY_LIMITS = {
  name: 100,
  email: 254,
  phone: 30,
  company: 120,
  address: 300,
  quantity: 50,
  message: 3000,
} as const;

export type EnquiryField = keyof typeof ENQUIRY_LIMITS;

export type EnquiryForm = Record<EnquiryField, string> & {
  category: string;
  /** Honeypot: hidden from people, bots tend to fill it in. Must stay empty. */
  website: string;
};

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
