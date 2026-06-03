"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import {
  Check,
  X,
  ShieldAlert,
  Truck,
  Package,
  Loader2,
} from "lucide-react";
import { StatusBadge, Badge } from "@/components/ui/Badge";
import { TRACKING_STAGES } from "@/lib/constants";
import {
  updateRequestStatus,
  setProfileVerification,
} from "@/app/admin/actions";
import type { TrackingStatusDB } from "@/lib/database.types";
import type { User, ProductRequest, TrackingStageKey } from "@/lib/types";

const roleStyle: Record<string, string> = {
  supplier: "bg-blue-50 text-blue-700",
  driver: "bg-purple-50 text-purple-700",
  warehouse: "bg-teal-50 text-teal-700",
  warehouse_owner: "bg-teal-50 text-teal-700",
  importer: "bg-amber-50 text-amber-700",
  admin: "bg-gray-900 text-white",
};

export function AdminPanel({
  initialUsers,
  initialRequests,
}: {
  initialUsers: User[];
  initialRequests: ProductRequest[];
}) {
  const [users, setUsers] = useState(initialUsers);
  const [requests, setRequests] = useState(initialRequests);
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [, startTransition] = useTransition();

  function decide(id: string, status: "verified" | "rejected") {
    const previous = users;
    // Optimistic update
    setUsers((list) => list.map((u) => (u.id === id ? { ...u, status } : u)));
    setPendingId(id);
    setError(null);
    startTransition(async () => {
      const res = await setProfileVerification(id, status === "verified");
      setPendingId(null);
      if (res && !res.ok) {
        setError(res.error);
        setUsers(previous); // rollback
      }
    });
  }

  function advanceStage(id: string, stage: TrackingStageKey) {
    const previous = requests;
    setRequests((list) =>
      list.map((r) => (r.id === id ? { ...r, currentStage: stage } : r)),
    );
    setPendingId(id);
    setError(null);
    startTransition(async () => {
      const res = await updateRequestStatus(id, stage as TrackingStatusDB);
      setPendingId(null);
      if (res && !res.ok) {
        setError(res.error);
        setRequests(previous); // rollback
      }
    });
  }

  const flagged = users.filter((u) => u.flagged);
  const pending = users.filter((u) => u.status === "pending");

  return (
    <div className="space-y-10">
      {error && (
        <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Fraud / spam detection */}
      {flagged.length > 0 && (
        <section className="card border-red-200 bg-red-50/50 p-6">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-red-700">
            <ShieldAlert className="h-5 w-5" /> Fraud & Spam Detection
            <Badge variant="rejected">{flagged.length} flagged</Badge>
          </h2>
          <ul className="space-y-3">
            {flagged.map((u) => (
              <li key={u.id} className="flex flex-wrap items-center gap-3 rounded-lg bg-white p-3">
                <Image src={u.avatar} alt={u.name} width={36} height={36} className="h-9 w-9 rounded-full" />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-primary">{u.name}</p>
                  <p className="truncate text-xs text-gray-500">{u.email}</p>
                </div>
                <Badge variant="rejected">Suspicious</Badge>
                <button onClick={() => decide(u.id, "rejected")} className="btn-outline px-3 py-1.5 text-xs">
                  <X className="h-3.5 w-3.5" /> Ban
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Applications to verify */}
      <section className="card p-6">
        <h2 className="mb-4 text-lg font-semibold text-primary">
          Pending Applications ({pending.length})
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-gray-100 text-xs uppercase text-gray-400">
                <th className="pb-3 font-medium">User</th>
                <th className="pb-3 font-medium">Role</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium">Joined</th>
                <th className="pb-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} className="border-b border-gray-50">
                  <td className="py-3">
                    <div className="flex items-center gap-3">
                      <Image src={u.avatar} alt={u.name} width={32} height={32} className="h-8 w-8 rounded-full" />
                      <div>
                        <p className="font-medium text-primary">{u.name}</p>
                        <p className="text-xs text-gray-400">{u.email || u.id.slice(0, 8)}</p>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${roleStyle[u.role] ?? "bg-gray-100 text-gray-700"}`}>
                      {u.role}
                    </span>
                  </td>
                  <td><StatusBadge status={u.status} /></td>
                  <td className="text-xs text-gray-400">{u.createdAt}</td>
                  <td>
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => decide(u.id, "verified")}
                        disabled={u.status === "verified" || pendingId === u.id}
                        className="rounded-md bg-green-50 p-2 text-green-600 transition hover:bg-green-100 disabled:opacity-40"
                        title="Approve"
                      >
                        {pendingId === u.id ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Check className="h-4 w-4" />
                        )}
                      </button>
                      <button
                        onClick={() => decide(u.id, "rejected")}
                        disabled={u.status === "rejected" || pendingId === u.id}
                        className="rounded-md bg-red-50 p-2 text-red-600 transition hover:bg-red-100 disabled:opacity-40"
                        title="Reject"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Shipment stage management */}
      <section className="card p-6">
        <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-primary">
          <Truck className="h-5 w-5 text-accent" /> Update Shipment Stages
        </h2>
        {requests.length === 0 ? (
          <p className="rounded-lg border border-dashed border-gray-200 p-6 text-center text-sm text-gray-500">
            No product requests yet.
          </p>
        ) : (
          <div className="space-y-3">
            {requests.map((r) => (
              <div key={r.id} className="flex flex-wrap items-center gap-3 rounded-lg border border-gray-100 p-4">
                <Package className="h-5 w-5 text-gray-400" />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-primary">{r.productName}</p>
                  <p className="text-xs text-gray-400">
                    {r.id.slice(0, 8)} • {r.importerName}
                  </p>
                </div>
                {pendingId === r.id && (
                  <Loader2 className="h-4 w-4 animate-spin text-accent" />
                )}
                <select
                  value={r.currentStage}
                  disabled={pendingId === r.id}
                  onChange={(e) => advanceStage(r.id, e.target.value as TrackingStageKey)}
                  className="rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-accent focus:outline-none disabled:opacity-50"
                >
                  {TRACKING_STAGES.map((s) => (
                    <option key={s.key} value={s.key}>{s.labelEn}</option>
                  ))}
                </select>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
