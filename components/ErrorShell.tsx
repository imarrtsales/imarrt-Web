import Image from "next/image";
import Link from "next/link";
import ImgHelper from "@/helper/img_helper";
import { SITE, whatsappLink } from "@/helper/site";

type ErrorShellProps = {
  /** Big display code, e.g. "404" or "500". */
  code: string;
  eyebrow: string;
  title: string;
  message: string;
  /** Primary action (e.g. a "Try again" button). Defaults to a link home. */
  primaryAction?: React.ReactNode;
  /** Optional reference shown for support (e.g. Next.js error digest). */
  reference?: string;
};

const btnDark =
  "inline-flex items-center justify-center bg-[#111111] text-[#F8E22A] px-8 py-[14px] rounded-[3px] no-underline text-[0.71rem] font-bold tracking-[0.17em] uppercase transition-[background,transform] duration-300 hover:bg-[#2B7A2B] hover:text-white hover:-translate-y-[2px] cursor-pointer border-0";

const btnOutline =
  "inline-flex items-center justify-center border-2 border-[#111111] text-[#111111] px-8 py-3 rounded-[3px] no-underline text-[0.71rem] font-bold tracking-[0.17em] uppercase transition-[background,color,transform] duration-300 hover:bg-[#111111] hover:text-[#F8E22A] hover:-translate-y-[2px]";

export const errorButtonClass = btnDark;

/**
 * Branded full-page layout shared by the 404, error and global-error pages.
 * Has no hooks, so it works in both server and client components.
 */
export default function ErrorShell({
  code,
  eyebrow,
  title,
  message,
  primaryAction,
  reference,
}: ErrorShellProps) {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8E22A] relative overflow-hidden">
      {/* Decorative circles, matching the hero */}
      <div
        aria-hidden
        className="absolute rounded-full bg-black/5 w-[560px] h-[560px] -top-[180px] -right-[160px] pointer-events-none"
      />
      <div
        aria-hidden
        className="absolute rounded-full bg-black/5 w-[260px] h-[260px] -bottom-[80px] left-[12%] pointer-events-none"
      />

      <header className="relative z-[1] max-w-[1380px] w-full mx-auto px-6 h-[68px] flex items-center">
        <Link href="/" aria-label={`${SITE.name} home`}>
          <Image
            src={ImgHelper.logo.main}
            alt={`${SITE.name} logo`}
            width={110}
            height={40}
            className="h-auto w-[110px]"
          />
        </Link>
      </header>

      <main
        id="main"
        className="relative z-[1] flex-1 flex items-center justify-center px-6 py-16"
      >
        <div className="max-w-[640px] text-center">
          <p
            aria-hidden
            className="font-playfair font-black text-[#111111] leading-none tracking-[-0.04em] text-[clamp(6rem,22vw,11rem)] opacity-0 [animation:fup_0.7s_0.1s_forwards]"
          >
            {code}
          </p>

          <span className="inline-block bg-[#111111] text-[#F8E22A] text-[0.6rem] font-bold tracking-[0.22em] uppercase px-[14px] py-[6px] rounded-sm mt-4 mb-5">
            {eyebrow}
          </span>

          <h1 className="font-poppins font-bold text-[#111111] leading-[1.15] text-[clamp(1.8rem,4vw,2.8rem)] mb-4">
            {title}
          </h1>

          <p className="text-[0.92rem] leading-[1.85] text-black/60 max-w-[480px] mx-auto mb-9">
            {message}
          </p>

          <div className="flex gap-3 justify-center flex-wrap max-[480px]:flex-col">
            {primaryAction ?? (
              <Link href="/" className={btnDark}>
                Back to Home
              </Link>
            )}
            {primaryAction && (
              <Link href="/" className={btnOutline}>
                Back to Home
              </Link>
            )}
            <Link href="/#contact" className={btnOutline}>
              Contact Us
            </Link>
          </div>

          {reference && (
            <p className="mt-8 text-[0.68rem] text-black/45 tracking-[0.05em]">
              Reference: <code className="font-mono">{reference}</code>
            </p>
          )}
        </div>
      </main>

      <footer className="relative z-[1] bg-[#111111] text-white/60 px-6 py-5">
        <div className="max-w-[1380px] mx-auto flex justify-between items-center flex-wrap gap-3 text-[0.72rem]">
          <span>
            Need help? Call{" "}
            <a
              href={SITE.phoneLinks[0].href}
              className="text-[#F8E22A] no-underline hover:underline"
            >
              {SITE.phoneLinks[0].label}
            </a>{" "}
            or email{" "}
            <a
              href={`mailto:${SITE.emails[0]}`}
              className="text-[#F8E22A] no-underline hover:underline"
            >
              {SITE.emails[0]}
            </a>
          </span>
          <a
            href={whatsappLink("Hi iMarrt! I need some help with your website.")}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#F8E22A] no-underline font-semibold hover:underline"
          >
            Chat on WhatsApp →
          </a>
        </div>
      </footer>
    </div>
  );
}
