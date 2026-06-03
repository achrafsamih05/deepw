import Link from "next/link";
import { Package, Search, MessageCircle, ShieldCheck, Truck, Globe2 } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SearchBar } from "@/components/home/SearchBar";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { SupplierCard } from "@/components/suppliers/SupplierCard";
import { suppliers } from "@/lib/mock-data";
import { whatsappLink, WHATSAPP_DEFAULT } from "@/lib/constants";

const FEATURES = [
  { icon: ShieldCheck, title: "Verified Suppliers", text: "Every supplier is vetted and badge-verified for trust and safety." },
  { icon: Truck, title: "End-to-End Logistics", text: "Drivers, warehouses, and shipping — managed from a single dashboard." },
  { icon: Globe2, title: "One Connected Platform", text: "Importers, suppliers, and logistics partners working seamlessly together." },
];

export default function HomePage() {
  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-primary text-white">
        <div
          className="absolute inset-0 -z-10 bg-cover bg-center opacity-25"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=1600&q=70')",
          }}
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/95 to-primary-700/90" />

        <div className="container-page py-20 text-center sm:py-28">
          <span className="mb-4 inline-block rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-accent">
            MCG Global • منصة الاستيراد الذكية
          </span>
          <h1 dir="rtl" className="mx-auto max-w-3xl text-4xl font-extrabold leading-tight sm:text-5xl">
            الاستيراد من الصين أصبح سهلاً
          </h1>
          <p dir="rtl" className="mx-auto mt-5 max-w-2xl text-base text-white/80 sm:text-lg">
            ابحث عن موردين موثوقين، مستودعات، سائقين، وخدمات لوجستية في منصة واحدة.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/request" className="btn-primary w-full sm:w-auto">
              <Package className="h-4 w-4" /> طلب منتج / Request Product
            </Link>
            <Link href="/suppliers" className="btn-outline w-full bg-white/10 text-white hover:bg-white/20 sm:w-auto">
              <Search className="h-4 w-4" /> البحث عن مورد / Find Supplier
            </Link>
            <a
              href={whatsappLink(WHATSAPP_DEFAULT, "مرحباً، أريد الاستفسار عن خدمات MCG Global")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary w-full bg-green-600 hover:bg-green-700 sm:w-auto"
            >
              <MessageCircle className="h-4 w-4" /> واتساب / WhatsApp
            </a>
          </div>

          <div className="mt-12">
            <SearchBar />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="container-page py-16">
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold text-primary sm:text-3xl">Product Categories</h2>
          <p className="mt-2 text-gray-500">Browse suppliers across our core industries.</p>
        </div>
        <CategoryGrid />
      </section>

      {/* Features */}
      <section className="bg-white py-16">
        <div className="container-page grid gap-6 md:grid-cols-3">
          {FEATURES.map((f) => (
            <div key={f.title} className="card flex flex-col gap-3 p-6">
              <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent-50 text-accent">
                <f.icon className="h-6 w-6" />
              </span>
              <h3 className="font-semibold text-primary">{f.title}</h3>
              <p className="text-sm text-gray-500">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured suppliers */}
      <section className="container-page py-16">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-primary sm:text-3xl">Featured Suppliers</h2>
            <p className="mt-2 text-gray-500">Top-rated, verified manufacturers ready to export.</p>
          </div>
          <Link href="/suppliers" className="hidden text-sm font-semibold text-accent hover:underline sm:block">
            View all →
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {suppliers.slice(0, 3).map((s) => (
            <SupplierCard key={s.id} supplier={s} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container-page pb-8">
        <div className="overflow-hidden rounded-2xl bg-primary p-10 text-center text-white sm:p-14">
          <h2 className="text-2xl font-bold sm:text-3xl">Ready to start importing?</h2>
          <p className="mx-auto mt-3 max-w-xl text-white/80">
            Submit a product request and let verified suppliers compete for your business.
          </p>
          <Link href="/request" className="btn-primary mt-6">
            <Package className="h-4 w-4" /> Request a Product
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
