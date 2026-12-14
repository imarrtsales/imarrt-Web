// Single source of truth for SEO / business details.
// Keep these in sync with what the page shows (Contact, Footer, About).
export const SITE = {
  url: "https://www.imarrt.com",
  name: "iMarrt",
  title: "iMarrt – Premium Readymade Garments Manufacturer & Exporter | Tirupur",
  description:
    "iMarrt is a Tirupur-based manufacturer, wholesaler and exporter of premium readymade knit and woven garments for infants, children and adults. Custom orders, private label and bulk supply to brands across 35+ countries.",
  ogImage: "/og-image.jpg",
  phones: ["+91-86754-50005", "+91-99655-10005"],
  emails: ["info@imarrt.com", "sales@imarrt.com"],
  address: {
    street: "#11/4, Rayapuram West St, Opp. ICICI/SBI ATM",
    locality: "Tirupur",
    region: "Tamil Nadu",
    postalCode: "641601",
    country: "IN",
  },
  mapUrl: "https://maps.app.goo.gl/MxhjV3xTvFSHckwU6",
  social: {
    instagram: "https://www.instagram.com/imarrt_official/",
    whatsapp: "https://wa.me/918675450005",
  },
} as const;
