"use client";

import { useEffect } from "react";
import ErrorShell, { errorButtonClass } from "@/components/ErrorShell";

// Catches runtime errors thrown while rendering any page below the root
// layout. The root layout (and its floating buttons) stays in place.
export default function ErrorPage({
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
    <ErrorShell
      code="500"
      eyebrow="Something Went Wrong"
      title="We hit a snag loading this page"
      message="An unexpected error occurred on our side. Please try again — if the problem continues, contact us and we'll sort it out quickly."
      reference={error.digest}
      primaryAction={
        <button type="button" onClick={() => reset()} className={errorButtonClass}>
          Try Again
        </button>
      }
    />
  );
}
