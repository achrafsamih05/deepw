 import { Users, Clock, Truck, ShieldAlert } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { StatCard } from "@/components/ui/StatCard";
import { AdminPanel } from "@/components/admin/AdminPanel";
import { getAllProfiles, getAllRequests } from "@/lib/queries";
import { mapRequest, type ProductRequestRow } from "@/lib/mappers";
import { adminUsers as mockAdminUsers, productRequests as mockProductRequests } from "@/lib/mock-data";
import { avatarUrl } from "@/lib/utils";
import type { User } from "@/lib/types";

export const dynamic = "force-dynamic";

type ProfileRow = {
  id: string;
  full_name: string | null;
  role: string;
  avatar_url: string | null;
  is_verified: boolean;
  created_at: string;
};

export default async function AdminPage() {
  const [profileRows, requestRows] = await Promise.all([
    getAllProfiles(),
    getAllRequests(),
  ]);

  const users: User[] =
    profileRows.length > 0
      ? (profileRows as unknown as ProfileRow[]).map((p) => ({
          id: p.id,
          name: p.full_name || "Unnamed",
          email: "", // emails live in auth.users; not exposed via profiles
          role: (p.role as User["role"]) || "importer",
          avatar: p.avatar_url || avatarUrl(p.full_name || "User"),
          status: p.is_verified ? "verified" : "pending",
          createdAt: new Date(p.created_at).toISOString().slice(0, 10),
        }))
      : mockAdminUsers;

  const requests =
    requestRows.length > 0
      ? (requestRows as unknown as ProductRequestRow[]).map(mapRequest)
      : mockProductRequests;

  const totalUsers = users.length;
  const pendingApplications = users.filter((u) => u.status === "pending").length;
  const activeShipments = requests.filter(
    (r) => r.currentStage === "shipping" || r.currentStage === "arrived",
  ).length;
  const flaggedAccounts = users.filter((u) => u.flagged).length;

  return (
    <>
      <Navbar />
      <main className="container-page py-10">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-primary">Admin Dashboard</h1>
          <p className="mt-1 text-gray-500">
            Manage users, verify applications, and monitor shipments.
          </p>
        </header>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Total Users" value={totalUsers.toLocaleString()} icon={Users} accent />
          <StatCard label="Pending Applications" value={pendingApplications} icon={Clock} />
          <StatCard label="Active Shipments" value={activeShipments} icon={Truck} />
          <StatCard label="Flagged Accounts" value={flaggedAccounts} icon={ShieldAlert} accent />
        </div>

        <div className="mt-8">
          <AdminPanel initialUsers={users} initialRequests={requests} />
        </div>
      </main>
      <Footer />
    </>
  );
}
