 "use client";

import { useState } from "react";
import { Bell, Truck, Ship, Store, Info, Check } from "lucide-react";
import { cn, timeAgo } from "@/lib/utils";
import type { NotificationItem } from "@/lib/types";

const ICONS = {
  supplier: Store,
  shipment: Ship,
  driver: Truck,
  system: Info,
} as const;

export function NotificationPanel({ items }: { items: NotificationItem[] }) {
  const [list, setList] = useState(items);
  const unread = list.filter((n) => !n.read).length;

  function markAllRead() {
    setList((l) => l.map((n) => ({ ...n, read: true })));
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between border-b border-gray-100 p-4">
        <h3 className="flex items-center gap-2 font-semibold text-primary">
          <Bell className="h-5 w-5 text-accent" /> Notifications
          {unread > 0 && (
            <span className="rounded-full bg-accent px-2 py-0.5 text-xs font-bold text-white">
              {unread}
            </span>
          )}
        </h3>
        <button
          onClick={markAllRead}
          className="flex items-center gap-1 text-xs font-medium text-accent hover:underline"
        >
          <Check className="h-3.5 w-3.5" /> Mark all read
        </button>
      </div>
      <ul className="max-h-96 divide-y divide-gray-50 overflow-y-auto scrollbar-thin">
        {list.map((n) => {
          const Icon = ICONS[n.type];
          return (
            <li
              key={n.id}
              className={cn(
                "flex gap-3 p-4 transition",
                !n.read && "bg-accent-50/40",
              )}
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary">
                <Icon className="h-4 w-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-primary">{n.title}</p>
                <p className="text-xs text-gray-500">{n.message}</p>
                <p className="mt-1 text-[11px] text-gray-400">{timeAgo(n.createdAt)}</p>
              </div>
              {!n.read && <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-accent" />}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
