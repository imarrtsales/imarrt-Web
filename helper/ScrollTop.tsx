"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import IconHelper from "@/helper/icon_helper";
import ImgHelper from "./img_helper";
import { whatsappLink } from "./site";

/** Floating WhatsApp button (always) + back-to-top button (after scrolling). */
export default function FloatingButtons() {
  const [show, setShow] = useState(false);
  const ArrowUp = IconHelper.arrow.up;

  useEffect(() => {
    const handleScroll = () => setShow(window.scrollY > 200);
    handleScroll(); // correct state when the page loads already scrolled
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <div className="fixed right-5 bottom-5 flex flex-col items-center gap-3 z-[999]">
      {/* WhatsApp (always visible) */}
      <a
        href={whatsappLink("Hi iMarrt! I'd like to know more about your garments.")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with iMarrt on WhatsApp"
        className="
          w-12 h-12 rounded-full flex items-center justify-center
          border-0 cursor-pointer transition-transform duration-300
          hover:scale-110
        "
      >
        <Image src={ImgHelper.Icons.whtasapp} alt="" width={40} height={40} />
      </a>

      {/* Scroll to top (only after scroll) */}
      {show && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="
            w-12 h-12 rounded-full flex items-center justify-center
            text-white border-0 cursor-pointer
            shadow-[0_4px_12px_rgba(0,0,0,0.2)]
            transition-all duration-300
            bg-[#0b1e3d] hover:bg-[#c9a84c]
          "
        >
          <ArrowUp size={22} aria-hidden />
        </button>
      )}
    </div>
  );
}
