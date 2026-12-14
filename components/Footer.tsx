import IconHelper from "@/helper/icon_helper";
import ImgHelper from "@/helper/img_helper";
import { SITE } from "@/helper/site";
import { Socialmedia } from "@/helper/Socialmedia";
import Image from "next/image";
import Link from "next/link";

const products = [
  { label: "Adults Garments", href: "/#products" },
  { label: "Children's Wear", href: "/#products" },
  { label: "Infants Wear", href: "/#products" },
  { label: "Custom Orders", href: "/#contact" },
  { label: "Private Label", href: "/#strengths" },
];

const company = [
  { label: "About Us", href: "/#about" },
  { label: "Our Process", href: "/#process" },
  { label: "Why iMarrt", href: "/#strengths" },
  { label: "Our Brand", href: "/#ourbrand" },
  { label: "Our Collections", href: "/#collections" },
  { label: "Contact", href: "/#contact" },
];

const contact = [
  {
    ico: IconHelper.contact.call,
    label: "Phone",
    links: SITE.phoneLinks.map((p) => ({ text: p.label, href: p.href })),
  },
  {
    ico: IconHelper.contact.mail,
    label: "Email",
    links: SITE.emails.map((e) => ({ text: e, href: `mailto:${e}` })),
  },
  {
    ico: IconHelper.contact.openbox,
    label: "Website",
    links: [{ text: SITE.displayUrl, href: SITE.url }],
  },
  {
    ico: IconHelper.contact.location,
    label: "Location",
    links: [
      {
        text: `${SITE.address.locality} – ${SITE.address.postalCodeDisplay}`,
        href: SITE.mapUrl,
        external: true,
      },
    ],
  },
];

const footerLink =
  "no-underline text-[0.78rem] text-[whitesmoke] transition-colors duration-[220ms] hover:text-[#F8E22A]";

const headingClass =
  "text-[0.7rem] font-black tracking-[0.18em] uppercase text-white/[0.38] mb-[18px]";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <>
      <footer
        className="
          bg-[#111111] text-white/[0.42]
          pt-16 px-14 pb-0
          max-[900px]:px-10 max-[900px]:pt-[52px]
          max-[600px]:px-6 max-[600px]:pt-12
        "
      >
        <div
          className="
            grid grid-cols-[2fr_1fr_1fr_1fr] gap-[52px]
            max-w-[1380px] mx-auto pb-12
            border-b border-white/[0.07]
            max-[900px]:grid-cols-2 max-[900px]:gap-8
            max-[600px]:grid-cols-1 max-[600px]:gap-8
          "
        >
          {/* Brand */}
          <div>
            <Link href="/#top" aria-label="iMarrt – back to top">
              <span className="bg-[#F8E22A] px-[10px] py-[6px] rounded-md inline-block hover:scale-105 transition-transform duration-300">
                <Image
                  src={ImgHelper.logo.main}
                  alt="iMarrt logo"
                  className="block w-[100px] h-auto"
                  width={120}
                  height={40}
                />
              </span>
            </Link>

            <p className="text-[0.78rem] leading-[1.85] mb-5 text-white mt-2">
              Premium readymade garments from the heart of Tirupur. Trusted by
              brands across 35+ countries for quality, reliability, and
              craftsmanship.
            </p>
            <span
              className="
                inline-flex items-center gap-[7px]
                text-[0.65rem] text-[whitesmoke]
                px-3 py-[5px]
                border border-white/[0.08] rounded-[20px]
              "
            >
              <span aria-hidden className="w-[6px] h-[6px] rounded-full bg-[#F8E22A] shrink-0" />
              Tirupur, Tamil Nadu — India&apos;s Knitwear Capital
            </span>
            <div className="py-5">
              <Socialmedia />
            </div>
          </div>

          {/* Products */}
          <nav aria-label="Products">
            <div className={headingClass}>Products</div>
            <ul className="list-none p-0 m-0">
              {products.map((p) => (
                <li key={p.label} className="mb-[10px]">
                  <Link href={p.href} className={footerLink}>
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Company */}
          <nav aria-label="Company">
            <div className={headingClass}>Company</div>
            <ul className="list-none p-0 m-0">
              {company.map((c) => (
                <li key={c.label} className="mb-[10px]">
                  <Link href={c.href} className={footerLink}>
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <div className={headingClass}>Contact</div>
            <address className="not-italic">
              <ul className="list-none p-0 m-0">
                {contact.map((c) => {
                  const Icon = c.ico;
                  return (
                    <li key={c.label} className="mb-[10px] flex items-start gap-[9px]">
                      <span
                        aria-hidden
                        className="
                          w-7 h-7 rounded-md
                          bg-[rgba(245,200,0,0.1)]
                          flex items-center justify-center shrink-0
                        "
                      >
                        <Icon size={13} color="#F8E22A" />
                      </span>
                      <span className="sr-only">{c.label}: </span>
                      <div className="flex flex-col items-start gap-[2px] pt-[5px]">
                        {c.links.map((l) => (
                          <a
                            key={l.text}
                            href={l.href}
                            {...("external" in l && l.external
                              ? { target: "_blank", rel: "noopener noreferrer" }
                              : {})}
                            className={footerLink}
                          >
                            {l.text}
                          </a>
                        ))}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </address>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="
            flex justify-between items-center
            max-w-[1380px] mx-auto pt-[22px] pb-7
            text-[0.68rem] flex-wrap gap-2
            max-[600px]:flex-col max-[600px]:items-start max-[600px]:gap-[6px]
          "
        >
          <span>© {year} iMarrt. All rights reserved.</span>

          <span className="flex items-center gap-[6px]">
            Built by{" "}
            <a
              href="https://www.mecatronix.one"
              target="_blank"
              rel="noopener noreferrer"
              className="group no-underline"
            >
              <span className="font-dancing inline-flex items-center gap-[6px]">
                <Image
                  src={ImgHelper.mecatronix.mecalogo}
                  alt=""
                  width={20}
                  height={20}
                />
                <span>
                  <span className="text-[#F8E22A] font-bold transition-colors duration-300 group-hover:text-white">
                    Meca
                  </span>
                  <span className="text-[#F8E22A] font-bold transition-colors duration-300 group-hover:text-red-600">
                    tronix
                  </span>
                </span>
              </span>
            </a>
          </span>
        </div>
      </footer>

      {/* ── CTA strip ── */}
      <div
        className="
          bg-[#F8E22A] px-14 py-[18px]
          max-[900px]:px-10 max-[900px]:py-4
          max-[600px]:px-6 max-[600px]:py-4
        "
      >
        <div
          className="
            max-w-[1380px] mx-auto
            flex justify-between items-center flex-wrap gap-3
          "
        >
          <span className="text-[0.85rem] font-bold text-[#111111]">
            Ready to place a bulk order? Let&apos;s talk.
          </span>
          <Link
            href="/#contact"
            className="
              bg-[#111111] text-[#F8E22A]
              text-[0.65rem] font-bold tracking-[0.13em] uppercase
              px-[22px] py-[10px] rounded-[4px]
              no-underline whitespace-nowrap
              transition-colors duration-[250ms] hover:bg-[#333]
            "
          >
            Get a Quote →
          </Link>
        </div>
      </div>
    </>
  );
}
