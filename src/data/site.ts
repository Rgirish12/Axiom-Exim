export const SITE = {
  name: 'Axiom Exim',
  legalName: 'AXIOM EXIM',
  tagline: 'Delivering Quality Across Borders',
  aboutHeading: 'Beyond Borders, Building Trust.',
  phoneDisplay: '+91 81499 36359',
  phoneHref: 'tel:+918149936359',
  whatsappNumber: '918149936359',
  whatsappMessage:
    'Hello Axiom Exim, I am interested in your products. Product: / Quantity: / Destination:',
  email: 'axiomexim18@gmail.com',
  address: {
    street: 'Savda, Tal. Raver',
    district: 'Dist. Jalgaon',
    state: 'Maharashtra',
    country: 'India',
    full: 'Savda, Tal. Raver, Dist. Jalgaon, Maharashtra, India',
  },
  // Set PUBLIC_FORM_ENDPOINT in environment (supports Formspree, Web3Forms, or custom JSON endpoint)
  formEndpoint: import.meta.env.PUBLIC_FORM_ENDPOINT ?? '',
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const message = customMessage ?? SITE.whatsappMessage;
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const PRODUCT_SLUGS = [
  'fresh-bananas',
  'banana-chips',
  'banana-powder',
  'turmeric-powder',
  'moringa-powder',
] as const;

export type ProductSlug = (typeof PRODUCT_SLUGS)[number];
