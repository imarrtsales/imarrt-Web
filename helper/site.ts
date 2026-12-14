// Single source of truth for SEO / business details.
// Components (Contact, Footer, About, floating buttons, error pages) read
// from here, so a phone number or email only needs changing in one place.

const WHATSAPP_NUMBER = "918675450005";

export const SITE = {
  url: "https://www.imarrt.com",
  displayUrl: "www.imarrt.com",
  name: "iMarrt",
  title: "iMarrt – Premium Readymade Garments Manufacturer & Exporter | Tirupur",
  description:
    "iMarrt is a Tirupur-based manufacturer, wholesaler and exporter of premium readymade knit and woven garments for infants, children and adults. Custom orders, private label and bulk supply to brands across 35+ countries.",
  ogImage: "/og-image.jpg",
  // Schema.org format (used in JSON-LD).
  phones: ["+91-86754-50005", "+91-99655-10005"],
  // Human-readable format + tel: link target.
  phoneLinks: [
    { label: "+91 86754 50005", href: "tel:+918675450005" },
    { label: "+91 99655 10005", href: "tel:+919965510005" },
  ],
  emails: ["info@imarrt.com", "sales@imarrt.com"],
  address: {
    street: "#11/4, Rayapuram West St, Opp. ICICI/SBI ATM",
    locality: "Tirupur",
    region: "Tamil Nadu",
    postalCode: "641601",
    postalCodeDisplay: "641 601",
    country: "IN",
  },
  mapUrl: "https://maps.app.goo.gl/MxhjV3xTvFSHckwU6",
  whatsappNumber: WHATSAPP_NUMBER,
  social: {
    facebook:
      "https://www.facebook.com/photo/?fbid=598104994988064&set=a.598104968321400",
    instagram: "https://www.instagram.com/imarrt_official/",
    whatsapp: `https://wa.me/${WHATSAPP_NUMBER}`,
  },
} as const;

/** WhatsApp chat link with an optional pre-filled message. */
export function whatsappLink(message?: string) {
  return message
    ? `${SITE.social.whatsapp}?text=${encodeURIComponent(message)}`
    : SITE.social.whatsapp;
}
