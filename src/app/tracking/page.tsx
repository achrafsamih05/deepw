import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { TrackingLookup } from "@/components/tracking/TrackingLookup";

export default function TrackingPage() {
  return (
    <>
      <Navbar />
      <main className="container-page py-12">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-primary">Track Your Order</h1>
          <p dir="rtl" className="mt-2 text-gray-500">
            تابع مراحل شحنتك من الطلب حتى التسليم
          </p>
        </header>
        <TrackingLookup />
      </main>
      <Footer />
    </>
  );
}
