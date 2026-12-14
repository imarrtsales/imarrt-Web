"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Shirt,
  PersonStanding,
  Baby,
  Sparkles,
  Crown,
  Briefcase,
} from "lucide-react";

const clothingTypes = [
  {
    name: "Men Clothing",
    icon: PersonStanding,
    gradient: "from-blue-500 to-indigo-600",
    accent: "#3B5BDB",
  },
  {
    name: "Women Clothing",
    icon: Shirt,
    gradient: "from-pink-500 to-rose-600",
    accent: "#E11D74",
  },
  {
    name: "Kids Clothing",
    icon: Baby,
    gradient: "from-amber-400 to-orange-500",
    accent: "#F59E0B",
  },
  {
    name: "Traditional Wear",
    icon: Crown,
    gradient: "from-purple-500 to-fuchsia-600",
    accent: "#9333EA",
  },
  {
    name: "Casual Wear",
    icon: Sparkles,
    gradient: "from-emerald-500 to-teal-600",
    accent: "#10B981",
  },
  {
    name: "Formal Wear",
    icon: Briefcase,
    gradient: "from-slate-700 to-slate-900",
    accent: "#1E293B",
  },
];

// "/#section" (not "#section") so the links also work from the 404 page.
const navLinks = [
  { label: "About", href: "/#about" },
  { label: "Products", href: "/#products" },
  { label: "Why Us", href: "/#strengths" },
  { label: "Process", href: "/#process" },
  { label: "Our Brand", href: "/#ourbrand" },
  { label: "Our Collections", href: "/#collections" },
];

const liClass =
  "max-[768px]:border-b max-[768px]:border-black/[0.07] last:max-[768px]:border-b-0 last:max-[768px]:pt-3 last:max-[768px]:px-6 last:max-[768px]:pb-0";

const linkClass =
  "no-underline text-black/60 text-[0.71rem] font-semibold tracking-[0.16em] uppercase transition-colors duration-[250ms] hover:text-[#2B7A2B] max-[768px]:block max-[768px]:px-6 max-[768px]:py-4 max-[768px]:text-[0.75rem] max-[768px]:text-black";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  // Rotate the clothing-type badge.
  useEffect(() => {
    let swap: ReturnType<typeof setTimeout> | undefined;
    const interval = setInterval(() => {
      setIsAnimating(true);
      swap = setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % clothingTypes.length);
        setIsAnimating(false);
      }, 300);
    }, 2200);

    return () => {
      clearInterval(interval);
      if (swap) clearTimeout(swap);
    };
  }, []);

  // Close the mobile menu with Escape, or when resizing up to desktop.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 768) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const close = () => setOpen(false);
  const current = clothingTypes[currentIndex];
  const Icon = current.icon;

  return (
    <nav
      id="top"
      aria-label="Main"
      className="fixed top-0 left-0 w-full z-20 bg-[#F8E22A] shadow-[0_3px_20px_rgba(0,0,0,0.13)]"
    >
      <div className="max-w-[1380px] mx-auto h-[68px] px-6 flex items-center justify-between">
        {/* Animated clothing-type showcase (decorative) */}
        <div className="flex items-center" aria-hidden>
          <div className="relative flex items-center gap-2.5 px-4 py-2 overflow-hidden">
            {/* Icon with rotation animation */}
            <div
              className={`relative flex items-center justify-center w-7 h-7 rounded-full bg-gradient-to-br ${current.gradient} text-white transition-all duration-500 ${
                isAnimating
                  ? "scale-0 rotate-180 opacity-0"
                  : "scale-100 rotate-0 opacity-100"
              }`}
              style={{ boxShadow: `0 2px 8px ${current.accent}50` }}
            >
              <Icon size={14} strokeWidth={2.5} />
            </div>

            {/* Text with slide animation */}
            <div className="relative overflow-hidden min-w-[120px]">
              <span
                className={`block text-black text-sm font-semibold tracking-wide whitespace-nowrap transition-all duration-500 ${
                  isAnimating
                    ? "translate-y-full opacity-0"
                    : "translate-y-0 opacity-100"
                }`}
              >
                {current.name}
              </span>
            </div>
          </div>
        </div>

        {/* Hamburger — visible only on mobile (max-w 768px) */}
        <button
          type="button"
          className="hidden max-[768px]:flex flex-col justify-center gap-[5px] w-9 h-9 bg-transparent border-0 cursor-pointer p-1 relative z-[1001]"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="main-menu"
        >
          <span
            className={`block h-[2px] w-full bg-[#111111] rounded-sm origin-center transition-[transform,opacity,width] duration-300 ${
              open ? "translate-y-[7px] rotate-45" : ""
            }`}
          />
          <span
            className={`block h-[2px] w-full bg-[#111111] rounded-sm origin-center transition-[transform,opacity,width] duration-300 ${
              open ? "opacity-0 !w-0" : ""
            }`}
          />
          <span
            className={`block h-[2px] w-full bg-[#111111] rounded-sm origin-center transition-[transform,opacity,width] duration-300 ${
              open ? "-translate-y-[7px] -rotate-45" : ""
            }`}
          />
        </button>

        {/* Overlay */}
        {open && (
          <div
            className="fixed inset-0 bg-black/35 z-[998] min-[769px]:hidden"
            onClick={close}
            aria-hidden
          />
        )}

        {/* Menu — on mobile, `invisible` when closed so links can't be tabbed to */}
        <ul
          id="main-menu"
          className={`
            flex gap-[30px] list-none m-0 p-0
            max-[768px]:fixed max-[768px]:top-[68px] max-[768px]:left-0 max-[768px]:right-0
            max-[768px]:bg-[#F8E22A] max-[768px]:flex-col max-[768px]:items-stretch max-[768px]:gap-0
            max-[768px]:pt-3 max-[768px]:pb-6 max-[768px]:shadow-[0_8px_32px_rgba(0,0,0,0.12)]
            max-[768px]:z-[999] max-[768px]:transition-[opacity,transform,visibility] max-[768px]:duration-[250ms]
            ${
              open
                ? "max-[768px]:opacity-100 max-[768px]:visible max-[768px]:translate-y-0"
                : "max-[768px]:opacity-0 max-[768px]:invisible max-[768px]:-translate-y-2"
            }
          `}
        >
          {navLinks.map((link) => (
            <li key={link.href} className={liClass}>
              <Link href={link.href} onClick={close} className={linkClass}>
                {link.label}
              </Link>
            </li>
          ))}

          <li className={liClass}>
            <Link
              href="/#contact"
              onClick={close}
              className="!bg-[#111111] !text-[#F8E22A] px-[22px] py-[9px] rounded-[3px] no-underline text-[0.71rem] font-semibold tracking-[0.16em] uppercase transition-colors duration-[250ms] hover:!bg-[#2B7A2B] hover:!text-white max-[768px]:block max-[768px]:text-center max-[768px]:!px-6 max-[768px]:!py-[13px]"
            >
              Enquire Now
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
