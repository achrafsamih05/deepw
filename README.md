# MCG Global 🌍

A production-ready full-stack platform connecting African Importers, Chinese Suppliers, Drivers, and Warehouse Owners — built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Supabase** (Postgres + Auth + Storage + RLS), optimized for one-click **Vercel** deployment.

---

## ✨ Features

| Module | Description |
| --- | --- |
| **Home / Discovery** | Bilingual (AR/EN) hero, global search & filter, product categories |
| **Suppliers** | Live Supabase listings with city & category filters + full profile pages |
| **Product Requests** | Multi-step form → Server Action → Supabase Storage upload + DB insert |
| **Logistics** | Live driver & warehouse listings filterable by city |
| **Order Tracking** | 7-stage visual stepper (Request → Delivered) backed by `tracking_status` enum |
| **Importer Dashboard** | Pulls the logged-in user's product requests & live tracking pipelines |
| **Admin Dashboard** | Live data; verify/reject users and advance shipment stages via Server Actions |
| **Auth** | Email + password (Supabase Auth) with sign-in / sign-up, role selector, session middleware |

---

## 🧱 Tech Stack

- **Next.js 14** (App Router, Server Actions) + **React 18**
- **TypeScript** end-to-end
- **Tailwind CSS** + custom design tokens
- **Supabase**: Postgres, Auth, Storage, Row Level Security
- **@supabase/ssr** for cookie-aware server/middleware clients
- **lucide-react** icons

---

## 🔐 1. Environment Variables

Copy `.env.example` to `.env.local` and fill in the values from your
Supabase project (`Dashboard → Project Settings → API`):

```bash
NEXT_PUBLIC_SUPABASE_URL=https://YOUR-PROJECT-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-public-key

# Server-only (never expose to the browser)
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

On **Vercel**, add the same three variables under
*Project Settings → Environment Variables*.

---

## 🗄️ 2. Database Setup

Open the Supabase Dashboard → **SQL Editor**, paste the contents of
[`supabase/schema.sql`](./supabase/schema.sql) and run it once.

It creates:

- Enums: `user_role`, `tracking_status`, `vehicle_type`
- Tables: `profiles`, `suppliers`, `drivers`, `warehouses`, `product_requests`
- Indexes on frequently-filtered columns (city, role, status, …)
- A `handle_new_user()` trigger that **auto-inserts a `profiles` row** when
  a user signs up via Supabase Auth (reads `full_name` / `role` from
  `raw_user_meta_data`)
- An `is_admin()` helper + Row-Level Security policies (public reads on
  catalogs, owner / admin writes, importer-only request reads)
- A public `product-images` Storage bucket with read-all / insert-auth policies

---

## 🚀 3. Getting Started

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

### Production build

```bash
npm run build
npm start
```

---

## 🧩 Architecture

```
src/
├── app/
│   ├── auth/actions.ts         # signIn / signUp / signOut Server Actions
│   ├── request/actions.ts      # createProductRequest (Storage upload + insert)
│   ├── admin/actions.ts        # updateRequestStatus, setProfileVerification
│   ├── admin/                  # Admin dashboard (admin role required)
│   ├── dashboard/              # Importer dashboard (auth required)
│   ├── login/                  # Sign-in & Sign-up (Supabase Auth)
│   ├── request/                # Multi-step product request form
│   ├── suppliers/              # Live listing + dynamic [id] profile
│   ├── logistics/              # Live drivers & warehouses
│   └── tracking/               # Public order tracking
├── components/                 # UI (unchanged design; now data-driven)
├── lib/
│   ├── supabase/
│   │   ├── client.ts           # createBrowserClient for Client Components
│   │   ├── server.ts           # createServerClient (cookies) + createAdminClient
│   │   └── middleware.ts       # updateSession + route protection
│   ├── database.types.ts       # Strongly-typed Database schema
│   ├── queries.ts              # Server-side data fetchers
│   ├── mappers.ts              # DB row → UI type mappers
│   └── mock-data.ts            # Fallback data when DB is empty (dev/demo)
├── middleware.ts               # Hooks updateSession on /dashboard & /admin
└── supabase/schema.sql         # One-shot DB setup script
```

### How requests flow

1. **Importer fills the form** → `RequestForm` calls the `createProductRequest`
   Server Action with `FormData`.
2. The action **verifies the session**, optionally uploads the image to the
   `product-images` Storage bucket, then inserts a `product_requests` row with
   `status = 'request_received'`.
3. The dashboard & admin pages `revalidatePath` immediately so the new request
   appears.
4. **Admins** advance the `status` via `updateRequestStatus`, RLS enforces the
   admin-only write.

---

## 🛡️ Route Protection

`src/middleware.ts` calls `updateSession` for every `/dashboard/*` and
`/admin/*` request:

- `/dashboard` redirects to `/login?redirect=…` when no session is present.
- `/admin` additionally checks `profiles.role === 'admin'` and redirects
  with `?reason=admin-only` otherwise.

---

## 🔐 Authentication

The `/login` page contains a **Sign In / Sign Up** toggle. Sign-up takes
`fullName`, `email`, `password`, and a `role` (`importer | supplier | driver
| warehouse_owner`) that is forwarded to `auth.signUp()` as user metadata —
the `handle_new_user` Postgres trigger then materializes the matching
`profiles` row automatically.

---

## ▲ Deploy to Vercel

1. Push to GitHub and import the repo into Vercel.
2. Add the three environment variables listed above.
3. Click **Deploy**. The build is fully static-where-possible and uses
   Server Components / Server Actions for everything that touches Supabase.
