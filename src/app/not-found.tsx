import Link from "next/link";
import { Compass } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-4 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-white">
        <Compass className="h-8 w-8" />
      </span>
      <h1 className="mt-6 text-4xl font-bold text-primary">404</h1>
      <p className="mt-2 text-gray-500">Sorry, we couldn&apos;t find that page.</p>
      <Link href="/" className="btn-primary mt-6">
        Back to Home
      </Link>
    </main>
  );
}
