import type { Metadata } from "next";
import ErrorShell from "@/components/ErrorShell";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <ErrorShell
      code="404"
      eyebrow="Page Not Found"
      title="This page has gone out of stock"
      message="The page you're looking for doesn't exist or may have been moved. Head back home to browse our garments, or get in touch and we'll help you find what you need."
    />
  );
}
