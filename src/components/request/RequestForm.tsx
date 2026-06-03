"use client";

import { useState, useRef } from "react";
import { useFormState, useFormStatus } from "react-dom";
import {
  Package,
  Hash,
  Wallet,
  FileText,
  ImagePlus,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { PRODUCT_CATEGORIES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import {
  createProductRequest,
  type RequestState,
} from "@/app/request/actions";

type FormFields = {
  productName: string;
  category: string;
  quantity: string;
  budget: string;
  description: string;
  imageName: string;
};

const STEPS = ["Product", "Details", "Review"] as const;
const initialState: RequestState = undefined;

export function RequestForm() {
  const [step, setStep] = useState(0);
  const [state, formAction] = useFormState(createProductRequest, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState<FormFields>({
    productName: "",
    category: PRODUCT_CATEGORIES[0].name,
    quantity: "",
    budget: "",
    description: "",
    imageName: "",
  });

  function update<K extends keyof FormFields>(key: K, value: FormFields[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  const canNext =
    step === 0
      ? form.productName.trim() !== "" && form.quantity.trim() !== ""
      : step === 1
        ? form.budget.trim() !== "" && form.description.trim() !== ""
        : true;

  if (state?.success) {
    return (
      <div className="card mx-auto max-w-xl p-10 text-center">
        <CheckCircle2 className="mx-auto h-14 w-14 text-green-500" />
        <h2 className="mt-4 text-2xl font-bold text-primary">Request Submitted!</h2>
        <p className="mt-2 text-gray-500">
          Your request for <strong>{form.productName}</strong> has been routed to the
          admin dashboard and matching suppliers. You&apos;ll be notified once a supplier responds.
        </p>
        <p className="mt-2 text-xs text-gray-400">Request ID: {state.id}</p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <a href="/dashboard" className="btn-primary">Go to Dashboard</a>
          <a href="/tracking" className="btn-outline">Track Order</a>
        </div>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      action={formAction}
      encType="multipart/form-data"
      className="card mx-auto max-w-2xl p-6 sm:p-8"
    >
      {/* Stepper header */}
      <div className="mb-8 flex items-center justify-between">
        {STEPS.map((label, i) => (
          <div key={label} className="flex flex-1 items-center">
            <div className="flex flex-col items-center">
              <span
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold",
                  i <= step ? "bg-accent text-white" : "bg-gray-200 text-gray-500",
                )}
              >
                {i + 1}
              </span>
              <span className="mt-1 text-xs font-medium text-gray-500">{label}</span>
            </div>
            {i < STEPS.length - 1 && (
              <span
                className={cn(
                  "mx-2 h-0.5 flex-1",
                  i < step ? "bg-accent" : "bg-gray-200",
                )}
              />
            )}
          </div>
        ))}
      </div>

      {/* Step 0 — keep all steps mounted (hidden) so FormData sees every field */}
      <div className={cn("space-y-5", step !== 0 && "hidden")}>
        <div>
          <label className="label">Product Name</label>
          <div className="relative">
            <Package className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              name="productName"
              className="input pl-9"
              placeholder="e.g. LED Headlights"
              value={form.productName}
              onChange={(e) => update("productName", e.target.value)}
            />
          </div>
        </div>
        <div>
          <label className="label">Category</label>
          <select
            name="category"
            className="input"
            value={form.category}
            onChange={(e) => update("category", e.target.value)}
          >
            {PRODUCT_CATEGORIES.map((c) => (
              <option key={c.name} value={c.name}>{c.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="label">Required Quantity</label>
          <div className="relative">
            <Hash className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              name="quantity"
              className="input pl-9"
              placeholder="e.g. 500 units"
              value={form.quantity}
              onChange={(e) => update("quantity", e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Step 1 */}
      <div className={cn("space-y-5", step !== 1 && "hidden")}>
        <div>
          <label className="label">Budget (USD)</label>
          <div className="relative">
            <Wallet className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              name="budget"
              className="input pl-9"
              placeholder="e.g. 10,000"
              value={form.budget}
              onChange={(e) => update("budget", e.target.value)}
            />
          </div>
        </div>
        <div>
          <label className="label">Description</label>
          <div className="relative">
            <FileText className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <textarea
              name="description"
              className="input min-h-[120px] pl-9"
              placeholder="Specifications, materials, target delivery date..."
              value={form.description}
              onChange={(e) => update("description", e.target.value)}
            />
          </div>
        </div>
        <div>
          <label className="label">Reference Image</label>
          <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-dashed border-gray-300 px-4 py-6 text-sm text-gray-500 hover:border-accent">
            <ImagePlus className="h-5 w-5 text-accent" />
            {form.imageName || "Click to upload an image"}
            <input
              ref={fileRef}
              name="image"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => update("imageName", e.target.files?.[0]?.name ?? "")}
            />
          </label>
          <p className="mt-1 text-xs text-gray-400">
            Uploaded to Supabase Storage bucket <code>product-images</code>.
          </p>
        </div>
      </div>

      {/* Step 2 */}
      {step === 2 && (
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-primary">Review your request</h3>
          <dl className="divide-y divide-gray-100 rounded-lg border border-gray-100">
            <Row label="Product" value={form.productName} />
            <Row label="Category" value={form.category} />
            <Row label="Quantity" value={form.quantity} />
            <Row label="Budget" value={`$${form.budget}`} />
            <Row label="Description" value={form.description} />
            <Row label="Image" value={form.imageName || "—"} />
          </dl>
        </div>
      )}

      {state && !state.success && (
        <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
          {state.error}
        </p>
      )}

      {/* Nav buttons */}
      <div className="mt-8 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          disabled={step === 0}
          className="btn-outline disabled:opacity-40"
        >
          <ChevronLeft className="h-4 w-4" /> Back
        </button>
        {step < STEPS.length - 1 ? (
          <button
            type="button"
            onClick={() => canNext && setStep((s) => s + 1)}
            disabled={!canNext}
            className="btn-primary disabled:opacity-40"
          >
            Next <ChevronRight className="h-4 w-4" />
          </button>
        ) : (
          <SubmitBtn />
        )}
      </div>
    </form>
  );
}

function SubmitBtn() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className="btn-primary">
      {pending ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" /> Submitting...
        </>
      ) : (
        "Submit Request"
      )}
    </button>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-4 px-4 py-3 text-sm">
      <dt className="w-28 shrink-0 font-medium text-gray-500">{label}</dt>
      <dd className="text-primary">{value}</dd>
    </div>
  );
}
