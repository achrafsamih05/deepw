"use client";

import { useState } from "react";
import { Search, PackageSearch } from "lucide-react";
import { OrderTracker } from "@/components/tracking/OrderTracker";
import { Badge } from "@/components/ui/Badge";
import { productRequests } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";
import type { ProductRequest } from "@/lib/types";

export function TrackingLookup() {
  const [orderId, setOrderId] = useState("");
  const [result, setResult] = useState<ProductRequest | null>(productRequests[0]);
  const [error, setError] = useState("");

  function search(e: React.FormEvent) {
    e.preventDefault();
    const found = productRequests.find(
      (r) => r.id.toLowerCase() === orderId.trim().toLowerCase(),
    );
    if (found) {
      setResult(found);
      setError("");
    } else {
      setResult(null);
      setError(`No order found for "${orderId}". Try: ${productRequests[0].id}`);
    }
  }

  return (
    <div className="space-y-8">
      <form
        onSubmit={search}
        className="card flex flex-col gap-3 p-5 sm:flex-row"
      >
        <div className="relative flex-1">
          <PackageSearch className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            className="input pl-9"
            placeholder="Enter order ID (e.g. req-1001)"
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
          />
        </div>
        <button type="submit" className="btn-primary px-6">
          <Search className="h-4 w-4" /> Track
        </button>
      </form>

      {error && (
        <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p>
      )}

      {result && (
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="card p-6 lg:col-span-2">
            <h2 className="mb-6 text-lg font-semibold text-primary">Shipment Progress</h2>
            <OrderTracker currentStage={result.currentStage} />
          </div>

          <aside className="card h-fit space-y-4 p-6">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-primary">Order {result.id}</h3>
              <Badge variant="accent">{result.category}</Badge>
            </div>
            <Detail label="Product" value={result.productName} />
            <Detail label="Quantity" value={result.quantity} />
            <Detail label="Budget" value={formatCurrency(result.budget)} />
            <Detail label="Importer" value={result.importerName} />
            <Detail label="Created" value={result.createdAt} />
          </aside>
        </div>
      )}
    </div>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between border-b border-gray-100 pb-2 text-sm">
      <span className="text-gray-500">{label}</span>
      <span className="font-medium text-primary">{value}</span>
    </div>
  );
}
