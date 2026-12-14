"use client";

import { useEffect } from "react";
import "./globals.css";
import { fontVariables } from "./fonts";
import ErrorShell, { errorButtonClass } from "@/components/ErrorShell";

// Last-resort boundary: catches errors thrown by the root layout itself.
// It replaces the root layout, so it must render its own <html> and <body>.
// Only active in production builds; in dev the Next.js overlay is shown.
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en" className={fontVariables}>
      <body>
        <title>Something went wrong | iMarrt</title>
        <ErrorShell
          code="500"
          eyebrow="Server Error"
          title="Something went wrong"
          message="The site ran into an unexpected problem. Please try again in a moment — if it keeps happening, contact us directly."
          reference={error.digest}
          primaryAction={
            <button type="button" onClick={() => reset()} className={errorButtonClass}>
              Try Again
            </button>
          }
        />
      </body>
    </html>
  );
}
