"use client";

import { useState } from "react";
import { submitEnquiry } from "@/lib/submit-enquiry";

type Status = "idle" | "sending" | "success" | "error";

const field =
  "mt-2 w-full rounded-lg border border-charcoal/20 bg-white px-4 py-3 text-sm focus:border-leaf focus:outline-none";

export function EnquiryForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    setStatus("sending");
    setError("");
    const res = await submitEnquiry(data);
    if (res.ok) {
      setStatus("success");
      form.reset();
    } else {
      setStatus("error");
      setError(res.error);
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="rounded-2xl bg-mist p-8">
        <h3 className="font-display text-2xl text-forest">Thank you.</h3>
        <p className="mt-2 text-charcoal/80">
          Your enquiry has been sent. Our team will get back to you shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate={false}>
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-medium">
          Full name *
          <input name="name" required className={field} autoComplete="name" />
        </label>
        <label className="text-sm font-medium">
          Email *
          <input name="email" type="email" required className={field} autoComplete="email" />
        </label>
        <label className="text-sm font-medium">
          Company
          <input name="company" className={field} autoComplete="organization" />
        </label>
        <label className="text-sm font-medium">
          Country
          <input name="country" className={field} autoComplete="country-name" />
        </label>
      </div>
      <label className="block text-sm font-medium">
        Enquiry type
        <select name="type" className={field} defaultValue="Wholesale">
          <option>Wholesale</option>
          <option>Export</option>
          <option>General</option>
        </select>
      </label>
      <label className="block text-sm font-medium">
        Message *
        <textarea name="message" required rows={5} className={field} />
      </label>
      {status === "error" && (
        <p role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        className="rounded-full bg-leaf px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Send enquiry"}
      </button>
    </form>
  );
}