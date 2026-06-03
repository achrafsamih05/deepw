import Link from "next/link";
import { Package, Truck, Bookmark, Activity } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { StatCard } from "@/components/ui/StatCard";
import { Badge } from "@/components/ui/Badge";
import { OrderTracker } from "@/components/tracking/OrderTracker";
import { NotificationPanel } from "@/components/communication/NotificationPanel";
import { ChatMock } from "@/components/communication/ChatMock";
import { SupplierCard } from "@/components/suppliers/SupplierCard";
import {
  getCurrentProfile,
  getMyRequests,
  getSuppliers,
} from "@/lib/queries";
import {
  mapRequest,
  mapSupplier,
  type ProductRequestRow,
  type SupplierRow,
} from "@/lib/mappers";
import {
  notifications,
  chatMessages,
  suppliers as mockSuppliers,
} from "@/lib/mock-data";
import { TRACKING_STAGES } from "@/lib/constants";
import { formatCurrency } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const [profile, requestRows, supplierRows] = await Promise.all([
    getCurrentProfile(),
    getMyRequests(),
    getSuppliers(),
  ]);

  const requests = (requestRows as unknown as ProductRequestRow[]).map(mapRequest);
  const liveSuppliers = (supplierRows as unknown as SupplierRow[]).map(mapSupplier);

  const savedSuppliers =
    liveSuppliers.length > 0
      ? liveSuppliers.filter((s) => s.verified).slice(0, 3)
      : mockSuppliers.filter((s) => s.verified).slice(0, 3);

  const activeRequests = requests.length;
  const ongoingDeals = requests.filter(
    (r) => r.currentStage !== "request_received" && r.currentStage !== "delivered",
  ).length;
  const shipments = requests.filter(
    (r) => r.currentStage === "shipping" || r.currentStage === "arrived",
  ).length;

  return (
    <>
      <Navbar />
      <main className="container-page py-10">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-primary">Importer Dashboard</h1>
          <p className="mt-1 text-gray-500">
            Welcome back{profile?.full_name ? `, ${profile.full_name}` : ""} — here&apos;s your activity overview.
          </p>
        </header>

        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Active Requests" value={activeRequests} icon={Package} accent />
          <StatCard label="Ongoing Deals" value={ongoingDeals} icon={Activity} />
          <StatCard label="Saved Suppliers" value={savedSuppliers.length} icon={Bookmark} />
          <StatCard label="Shipments" value={shipments} icon={Truck} accent />
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          {/* Requests + pipeline */}
          <div className="space-y-8 lg:col-span-2">
            <section className="card p-6">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-primary">My Product Requests</h2>
                <Link href="/request" className="text-sm font-semibold text-accent hover:underline">
                  + New request
                </Link>
              </div>

              {requests.length === 0 ? (
                <div className="rounded-lg border border-dashed border-gray-200 p-8 text-center">
                  <p className="text-sm text-gray-500">
                    You haven&apos;t submitted any product requests yet.
                  </p>
                  <Link href="/request" className="btn-primary mt-4 inline-flex">
                    Submit your first request
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {requests.map((r) => {
                    const stageLabel = TRACKING_STAGES.find((s) => s.key === r.currentStage)?.labelEn;
                    return (
                      <div key={r.id} className="rounded-lg border border-gray-100 p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <p className="font-medium text-primary">{r.productName}</p>
                            <p className="text-xs text-gray-500">
                              {r.id.slice(0, 8)} • {r.quantity} • {formatCurrency(r.budget)}
                            </p>
                          </div>
                          <Badge variant="accent">{stageLabel}</Badge>
                        </div>
                        <div className="mt-4">
                          <OrderTracker currentStage={r.currentStage} compact />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

            <section>
              <h2 className="mb-4 text-lg font-semibold text-primary">Featured Suppliers</h2>
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {savedSuppliers.map((s) => (
                  <SupplierCard key={s.id} supplier={s} />
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar: notifications + chat */}
          <aside className="space-y-6">
            <NotificationPanel items={notifications} />
            <ChatMock initial={chatMessages} />
          </aside>
        </div>
      </main>
      <Footer />
    </>
  );
}
