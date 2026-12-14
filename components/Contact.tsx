"use client";

import IconHelper from "@/helper/icon_helper";
import { SITE } from "@/helper/site";
import {
  ENQUIRY_CATEGORIES,
  ENQUIRY_LIMITS,
  type EnquiryForm,
} from "@/helper/enquiry";
import { useEffect, useState } from "react";

const contactInfo = [
  {
    ico: IconHelper.contact.location,
    label: "Address",
    lines: [
      {
        text: `${SITE.address.street}, ${SITE.address.locality} – ${SITE.address.postalCodeDisplay}`,
        href: SITE.mapUrl,
        external: true,
      },
    ],
  },
  {
    ico: IconHelper.contact.call,
    label: "Phone",
    lines: SITE.phoneLinks.map((p) => ({ text: p.label, href: p.href })),
  },
  {
    ico: IconHelper.contact.mail,
    label: "Email",
    lines: SITE.emails.map((e) => ({ text: e, href: `mailto:${e}` })),
  },
  {
    ico: IconHelper.contact.openbox,
    label: "Website",
    lines: [{ text: SITE.displayUrl, href: SITE.url }],
  },
] as const;

const fieldBase =
  "w-full border-[1.5px] border-[#E0E0E0] rounded-[4px] px-[15px] py-3 font-poppins text-[0.84rem] text-[#111111] bg-white outline-none transition-colors duration-[250ms] focus:border-[#D4A800] focus-visible:outline-none";

const labelBase =
  "text-[0.62rem] font-bold tracking-[0.15em] uppercase text-[#666666]";

const initialFormData: EnquiryForm = {
  name: "",
  address: "",
  company: "",
  category: ENQUIRY_CATEGORIES[0],
  email: "",
  phone: "",
  quantity: "",
  message: "",
  website: "",
};

type Status =
  | { type: "idle" }
  | { type: "loading" }
  | { type: "success" }
  | { type: "error"; message: string };

export default function Contact() {
  const [formData, setFormData] = useState<EnquiryForm>(initialFormData);
  const [status, setStatus] = useState<Status>({ type: "idle" });

  // Hide the success message after a few seconds.
  useEffect(() => {
    if (status.type !== "success") return;
    const t = setTimeout(() => setStatus({ type: "idle" }), 6000);
    return () => clearTimeout(t);
  }, [status]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status.type === "error") setStatus({ type: "idle" });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus({ type: "loading" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      // The server may answer with non-JSON (e.g. a proxy error page).
      const data: { message?: string } = await res.json().catch(() => ({}));

      if (!res.ok) {
        setStatus({
          type: "error",
          message:
            data.message ||
            "We couldn't send your enquiry. Please try again or contact us on WhatsApp.",
        });
        return;
      }

      setStatus({ type: "success" });
      setFormData(initialFormData);
    } catch (error) {
      console.error("Enquiry request failed:", error);
      setStatus({
        type: "error",
        message:
          "Network error — please check your connection and try again.",
      });
    }
  };

  const loading = status.type === "loading";

  return (
    <section className="bg-[#F8E22A]" id="contact" aria-labelledby="contact-title">
      <div
        className="
          max-w-[1380px] mx-auto px-14 py-[100px]
          grid grid-cols-2 gap-[88px] items-start
          max-[900px]:grid-cols-1 max-[900px]:gap-[52px] max-[900px]:px-10 max-[900px]:py-[72px]
          max-[600px]:px-6 max-[600px]:py-14 max-[600px]:gap-10
        "
      >
        {/* Left — Info */}
        <div className="rv">
          <span
            className="
              inline-block bg-[#111111] text-[#F8E22A]
              text-[0.6rem] font-bold tracking-[0.22em] uppercase
              px-[14px] py-[6px] rounded-sm mb-4
            "
          >
            Get In Touch
          </span>

          <h2
            id="contact-title"
            className="
              font-poppins font-bold text-[#111111] leading-[1.1] mb-4
              text-[clamp(2.4rem,3.8vw,3.8rem)]
            "
          >
            Place Your Order Today
          </h2>

          <p className="text-[0.87rem] leading-[1.9] text-[#666666] mb-[34px]">
            Ready to source premium garments from Tirupur? Our team responds
            within 24 hours with pricing and details.
          </p>

          <div className="pt-2">
            {contactInfo.map((item) => {
              const Icon = item.ico;
              return (
                <div
                  key={item.label}
                  className="
                    flex gap-[14px] items-start py-[18px]
                    border-b-[1.5px] border-black/10 last:border-b-0
                  "
                >
                  <div
                    aria-hidden
                    className="
                      w-10 h-10 bg-white rounded-md
                      flex items-center justify-center text-base shrink-0
                    "
                  >
                    <Icon size={24} />
                  </div>

                  <div>
                    <div className="text-[0.6rem] font-bold tracking-[0.17em] uppercase text-black/[0.42] mb-[3px]">
                      {item.label}
                    </div>
                    {item.lines.map((line) => (
                      <a
                        key={line.text}
                        href={line.href}
                        {...("external" in line && line.external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className="block text-[0.88rem] font-semibold text-[#111111] leading-[1.5] no-underline hover:text-[#2B7A2B] transition-colors"
                      >
                        {line.text}
                      </a>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex items-center gap-2 pt-8 text-[0.72rem] text-[#111111]">
            <span aria-hidden className="w-2 h-2 rounded-full bg-[#3dba6f] shrink-0" />
            Typically responds within 24 hours
          </div>
        </div>

        {/* Right — Form */}
        <div className="rv">
          <div
            className="
              bg-white rounded-[10px] p-[42px]
              shadow-[12px_12px_0_rgba(0,0,0,0.1)]
              max-[600px]:px-5 max-[600px]:py-7 max-[600px]:shadow-[6px_6px_0_rgba(0,0,0,0.1)]
            "
          >
            <h3
              className="
                font-poppins text-[2rem] font-bold text-[#111111] mb-[26px]
                max-[600px]:text-[1.7rem]
              "
            >
              Send an Enquiry
            </h3>

            <p className="text-[0.8rem] text-[#666666] mb-7">
              Fill in the details and we&apos;ll get back to you with a quote.
              Fields marked <span aria-hidden>*</span>
              <span className="sr-only">with an asterisk</span> are required.
            </p>

            <form onSubmit={handleSubmit} className="relative">
              {/* Honeypot — invisible to people, catches simple spam bots */}
              <div aria-hidden className="absolute -left-[9999px] w-px h-px overflow-hidden">
                <label htmlFor="enq-website">Leave this field empty</label>
                <input
                  id="enq-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.website}
                  onChange={handleChange}
                />
              </div>

              <div
                className="
                  grid grid-cols-2 gap-[14px]
                  max-[600px]:grid-cols-1
                "
              >
                <div className="flex flex-col gap-[6px]">
                  <label htmlFor="enq-name" className={labelBase}>
                    Your Name *
                  </label>
                  <input
                    id="enq-name"
                    name="name"
                    type="text"
                    placeholder="Full name"
                    autoComplete="name"
                    required
                    maxLength={ENQUIRY_LIMITS.name}
                    value={formData.name}
                    onChange={handleChange}
                    className={fieldBase}
                  />
                </div>

                <div className="flex flex-col gap-[6px]">
                  <label htmlFor="enq-address" className={labelBase}>
                    Your Address
                  </label>
                  <input
                    id="enq-address"
                    name="address"
                    type="text"
                    placeholder="Your Address & Pincode"
                    autoComplete="street-address"
                    maxLength={ENQUIRY_LIMITS.address}
                    value={formData.address}
                    onChange={handleChange}
                    className={fieldBase}
                  />
                </div>

                <div className="flex flex-col gap-[6px]">
                  <label htmlFor="enq-company" className={labelBase}>
                    Company
                  </label>
                  <input
                    id="enq-company"
                    name="company"
                    type="text"
                    placeholder="Brand / Company"
                    autoComplete="organization"
                    maxLength={ENQUIRY_LIMITS.company}
                    value={formData.company}
                    onChange={handleChange}
                    className={fieldBase}
                  />
                </div>

                <div className="flex flex-col gap-[6px]">
                  <label htmlFor="enq-category" className={labelBase}>
                    Category
                  </label>
                  <select
                    id="enq-category"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className={fieldBase}
                  >
                    {ENQUIRY_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-[6px] col-span-2 max-[600px]:col-span-1">
                  <label htmlFor="enq-email" className={labelBase}>
                    Email Address *
                  </label>
                  <input
                    id="enq-email"
                    name="email"
                    type="email"
                    placeholder="your@email.com"
                    autoComplete="email"
                    required
                    maxLength={ENQUIRY_LIMITS.email}
                    value={formData.email}
                    onChange={handleChange}
                    className={fieldBase}
                  />
                </div>

                <div className="flex flex-col gap-[6px]">
                  <label htmlFor="enq-phone" className={labelBase}>
                    Phone Number
                  </label>
                  <input
                    id="enq-phone"
                    name="phone"
                    type="tel"
                    placeholder="+91 00000 00000"
                    autoComplete="tel"
                    maxLength={ENQUIRY_LIMITS.phone}
                    value={formData.phone}
                    onChange={handleChange}
                    className={fieldBase}
                  />
                </div>

                <div className="flex flex-col gap-[6px]">
                  <label htmlFor="enq-quantity" className={labelBase}>
                    Required Quantity (pcs)
                  </label>
                  <input
                    id="enq-quantity"
                    name="quantity"
                    type="text"
                    inputMode="numeric"
                    placeholder="e.g. 500"
                    maxLength={ENQUIRY_LIMITS.quantity}
                    value={formData.quantity}
                    onChange={handleChange}
                    className={fieldBase}
                  />
                </div>

                <div className="flex flex-col gap-[6px] col-span-2 max-[600px]:col-span-1">
                  <label htmlFor="enq-message" className={labelBase}>
                    Requirements
                  </label>
                  <textarea
                    id="enq-message"
                    name="message"
                    placeholder="Style, fabric, timeline, labeling needs..."
                    maxLength={ENQUIRY_LIMITS.message}
                    value={formData.message}
                    onChange={handleChange}
                    className={`${fieldBase} h-[108px] resize-none`}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                aria-busy={loading}
                className="
                  w-full bg-[#F8E22A] text-[#111111] border-0 rounded-[4px]
                  py-[15px] font-poppins text-[0.76rem] font-bold
                  tracking-[0.17em] uppercase cursor-pointer mt-5
                  transition-[background,transform] duration-300
                  hover:bg-[#f5f82a] hover:-translate-y-[2px]
                  disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0
                "
              >
                {loading
                  ? "Sending…"
                  : status.type === "success"
                  ? "✓ Sent! We'll respond within 24 hours."
                  : "Send Enquiry ✦"}
              </button>

              {/* Announced to screen readers when it changes */}
              <div aria-live="polite" className="min-h-[1.25rem] mt-3">
                {status.type === "error" && (
                  <p
                    role="alert"
                    className="text-[0.78rem] text-[#B42318] bg-[#FEF3F2] border border-[#FECDCA] rounded-[4px] px-3 py-2"
                  >
                    {status.message}
                  </p>
                )}
                {status.type === "success" && (
                  <p className="text-[0.78rem] text-[#2B7A2B]">
                    Thank you! Your enquiry has been sent to our team.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
