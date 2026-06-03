import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { RequestForm } from "@/components/request/RequestForm";

export default function RequestPage() {
  return (
    <>
      <Navbar />
      <main className="container-page py-12">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-primary">Request a Product</h1>
          <p dir="rtl" className="mt-2 text-gray-500">
            أرسل طلبك وسيتم توجيهه إلى الموردين الموثوقين تلقائياً
          </p>
        </header>
        <RequestForm />
      </main>
      <Footer />
    </>
  );
}
