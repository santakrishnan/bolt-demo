import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "404 | Bolt Design Demo",
  description: "Page not found",
};

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-4">
      <h1 className="font-bold text-4xl">404</h1>
      <p className="text-muted-foreground">Page not found</p>
      <Link
        className="rounded-md bg-primary px-4 py-2 text-primary-foreground hover:bg-primary/90"
        href="/"
      >
        Go Home
      </Link>
    </div>
  );
}
