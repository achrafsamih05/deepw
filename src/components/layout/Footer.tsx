import Link from "next/link";
import { Globe, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-20 bg-primary text-white">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-white">
              <Globe className="h-5 w-5" />
            </span>
            <span className="text-lg font-bold">
              MCG <span className="text-accent">Global</span>
            </span>
          </Link>
          <p className="mt-4 text-sm text-white/70">
            Connecting African importers with trusted Chinese suppliers,
            warehouses, drivers, and logistics — all in one platform.
          </p>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-accent">
            Platform
          </h4>
          <ul className="space-y-2 text-sm text-white/70">
            <li><Link href="/suppliers" className="hover:text-white">Find Suppliers</Link></li>
            <li><Link href="/request" className="hover:text-white">Request a Product</Link></li>
            <li><Link href="/logistics" className="hover:text-white">Logistics & Warehouses</Link></li>
            <li><Link href="/tracking" className="hover:text-white">Track Order</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-accent">
            Account
          </h4>
          <ul className="space-y-2 text-sm text-white/70">
            <li><Link href="/dashboard" className="hover:text-white">Dashboard</Link></li>
            <li><Link href="/admin" className="hover:text-white">Admin Panel</Link></li>
            <li><Link href="/login" className="hover:text-white">Sign In</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-accent">
            Contact
          </h4>
          <ul className="space-y-3 text-sm text-white/70">
            <li className="flex items-center gap-2"><Mail className="h-4 w-4" /> support@mcg.global</li>
            <li className="flex items-center gap-2"><Phone className="h-4 w-4" /> +86 138 0000 0000</li>
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4" /> Guangzhou • Lagos • Dakar</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/50">
        © {new Date().getFullYear()} MCG Global. All rights reserved.
      </div>
    </footer>
  );
}
