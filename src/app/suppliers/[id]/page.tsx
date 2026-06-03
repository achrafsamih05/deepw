import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BadgeCheck, MapPin, Briefcase, Award, MessageCircle, ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { RatingStars } from "@/components/ui/RatingStars";
import { Badge } from "@/components/ui/Badge";
import { getSupplierById } from "@/lib/queries";
import { mapSupplier, type SupplierRow } from "@/lib/mappers";
import { suppliers as mockSuppliers } from "@/lib/mock-data";
import { whatsappLink } from "@/lib/constants";

export const dynamic = "force-dynamic";

export default async function SupplierProfilePage({
  params,
}: {
  params: { id: string };
}) {
  // Try the live database first, then fall back to mock data.
  const row = await getSupplierById(params.id);
  const supplier =
    row !== null && row !== undefined
      ? mapSupplier(row as unknown as SupplierRow)
      : mockSuppliers.find((s) => s.id === params.id);

  if (!supplier) notFound();

  return (
    <>
      <Navbar />
      <main className="container-page py-10">
        <Link href="/suppliers" className="mb-6 inline-flex items-center gap-1 text-sm font-medium text-gray-500 hover:text-accent">
          <ArrowLeft className="h-4 w-4" /> Back to suppliers
        </Link>

        {/* Header */}
        <div className="card overflow-hidden">
          <div className="relative h-48 w-full bg-gray-100 sm:h-60">
            <Image src={supplier.coverImage} alt={supplier.companyName} fill className="object-cover" />
          </div>
          <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center">
            <Image
              src={supplier.logo}
              alt={supplier.companyName}
              width={80}
              height={80}
              className="-mt-16 h-20 w-20 rounded-xl border-4 border-white bg-white shadow"
            />
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-bold text-primary">{supplier.companyName}</h1>
                {supplier.verified && (
                  <Badge variant="verified">
                    <BadgeCheck className="h-3.5 w-3.5" /> Verified
                  </Badge>
                )}
              </div>
              <p className="mt-1 text-sm text-gray-500">{supplier.specialization}</p>
              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-500">
                <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {supplier.city}, {supplier.country}</span>
                <span className="flex items-center gap-1"><Briefcase className="h-4 w-4" /> {supplier.yearsOfExperience} years</span>
                <RatingStars rating={supplier.rating} reviewsCount={supplier.reviewsCount} />
              </div>
            </div>
            <a
              href={whatsappLink(supplier.whatsapp, `Hi ${supplier.companyName}, I'm interested in your products.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary bg-green-600 hover:bg-green-700"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          {/* Main */}
          <div className="space-y-8 lg:col-span-2">
            <section className="card p-6">
              <h2 className="mb-3 text-lg font-semibold text-primary">About</h2>
              <p className="text-sm leading-relaxed text-gray-600">
                {supplier.description || "No description provided yet."}
              </p>
            </section>

            {supplier.products.length > 0 && (
              <section className="card p-6">
                <h2 className="mb-4 text-lg font-semibold text-primary">Products</h2>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                  {supplier.products.map((p) => (
                    <div key={p.id} className="overflow-hidden rounded-lg border border-gray-100">
                      <div className="relative h-28 w-full bg-gray-100">
                        <Image src={p.image} alt={p.name} fill className="object-cover" />
                      </div>
                      <div className="p-3">
                        <p className="truncate text-sm font-medium text-primary">{p.name}</p>
                        <p className="text-xs text-accent">{p.priceRange}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            {supplier.certificates.length > 0 && (
              <section className="card p-6">
                <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-primary">
                  <Award className="h-5 w-5 text-accent" /> Certifications
                </h2>
                <ul className="space-y-2">
                  {supplier.certificates.map((c) => (
                    <li key={c} className="flex items-center gap-2 text-sm text-gray-600">
                      <BadgeCheck className="h-4 w-4 text-green-600" /> {c}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section className="card p-6">
              <h2 className="mb-2 text-lg font-semibold text-primary">Rating</h2>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold text-primary">{supplier.rating.toFixed(1)}</span>
                <span className="text-sm text-gray-400">/ 5.0</span>
              </div>
              <RatingStars rating={supplier.rating} reviewsCount={supplier.reviewsCount} className="mt-2" />
            </section>
          </aside>
        </div>
      </main>
      <Footer />
    </>
  );
}
