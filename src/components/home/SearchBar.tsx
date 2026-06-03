"use client";

import { useState } from "react";
import { Search } from "lucide-react";

const FILTERS = ["All", "Products", "Suppliers", "Warehouses", "Drivers"] as const;

export function SearchBar() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [query, setQuery] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // MVP: log the global search intent. Wire to /api/search later.
    // eslint-disable-next-line no-console
    console.log("Global search:", { filter, query });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto w-full max-w-3xl rounded-2xl bg-white p-2 shadow-card"
    >
      <div className="flex flex-col gap-2 sm:flex-row">
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value as (typeof FILTERS)[number])}
          className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-3 text-sm font-medium text-primary focus:outline-none"
        >
          {FILTERS.map((f) => (
            <option key={f} value={f}>
              {f}
            </option>
          ))}
        </select>
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products, suppliers, warehouses, drivers..."
            className="w-full rounded-lg border border-gray-200 py-3 pl-9 pr-3 text-sm focus:border-accent focus:outline-none"
          />
        </div>
        <button type="submit" className="btn-primary px-6">
          <Search className="h-4 w-4" /> Search
        </button>
      </div>
    </form>
  );
}
