"use client";

import Link from "next/link";
import { useState } from "react";
import { Globe, Menu, X, Package } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/suppliers", label: "Suppliers" },
  { href: "/logistics", label: "Logistics" },
  { href: "/request", label: "Request Product" },
  { href: "/tracking", label: "Track Order" },
  { href: "/dashboard", label: "Dashboard" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur">
      <nav className="container-page flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white">
            <Globe className="h-5 w-5" />
          </span>
          <span className="text-lg font-bold text-primary">
            MCG <span className="text-accent">Global</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-primary/80 transition hover:text-accent"
            >
              {link.label}
            </Link>
          ))}
          <Link href="/login" className="btn-outline px-4 py-2">
            Sign In
          </Link>
          <Link href="/request" className="btn-primary px-4 py-2">
            <Package className="h-4 w-4" /> Request
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="rounded-md p-2 text-primary md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={cn(
          "overflow-hidden border-t border-gray-100 bg-white transition-all md:hidden",
          open ? "max-h-96" : "max-h-0",
        )}
      >
        <div className="container-page flex flex-col gap-1 py-3">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-md px-3 py-2.5 text-sm font-medium text-primary hover:bg-primary-50"
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-2 flex gap-2">
            <Link href="/login" onClick={() => setOpen(false)} className="btn-outline flex-1">
              Sign In
            </Link>
            <Link href="/request" onClick={() => setOpen(false)} className="btn-primary flex-1">
              Request
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
