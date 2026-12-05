"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { submitEnquiry } from "@/lib/submit-enquiry";
import { cn } from "@/lib/utils";

type Status = "idle" | "sending" | "success" | "error";
const TYPES = ["Wholesale", "Export", "General"];

function Field({
  label,
  name,
  type = "text",
  required,
  textarea,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  textarea?: boolean;
}) {
  const base =
    "peer w-full bg-transparent pb-3 pt-7 text-lg text-ink outline-none placeholder-transparent";
  return (
    <label className="relative block border-b border-ink/25">
      {textarea ? (
        <textarea name={name} required={required} rows={4} placeholder=" " className={cn(base, "resize-none")} />
      ) : (
        <input name={name} type={type} required={required} placeholder=" " className={base} />
      )}
      <span className="pointer-events-none absolute left-0 top-7 origin-left text-ink/50 transition-all duration-300 peer-focus:top-0 peer-focus:scale-75 peer-focus:text-ink peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:scale-75">
        {label}
        {required && " *"}
      </span>
      <span className="absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-leaf transition-transform duration-500 peer-focus:scale-x-100" />
    </label>
  );
}

export function EnquiryForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [type, setType] = useState(TYPES[0]);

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

  return (
    <AnimatePresence mode="wait">
      {status === "success" ? (
        <motion.div
          key="ok"
          role="status"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="py-16"
        >
          <p className="label text-gold-deep">Sent</p>
          <h3 className="mt-4 font-display text-[clamp(2.5rem,5vw,5rem)] leading-[0.95] tracking-[-0.04em]">
            Thank <span className="font-serif italic text-gold-deep">you</span>.
          </h3>
          <p className="mt-6 max-w-sm text-ink/70">Your enquiry has been sent. Our team will get back to you shortly.</p>
        </motion.div>
      ) : (
        <motion.form key="form" onSubmit={onSubmit} className="space-y-10" exit={{ opacity: 0 }}>
          <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
          <input type="hidden" name="type" value={type} />

          <fieldset>
            <legend className="label text-ink/50">Enquiry type</legend>
            <div role="radiogroup" className="mt-4 flex flex-wrap gap-3">
              {TYPES.map((t) => (
                <button
                  key={t}
                  type="button"
                  role="radio"
                  aria-checked={type === t}
                  onClick={() => setType(t)}
                  className={cn(
                    "label relative overflow-hidden rounded-full border px-6 py-3 transition-colors duration-500",
                    type === t ? "border-ink text-ivory" : "border-ink/25 hover:border-ink"
                  )}
                >
                  {type === t && (
                    <motion.span
                      layoutId="form-chip"
                      className="absolute inset-0 bg-ink"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  <span className="relative">{t}</span>
                </button>
              ))}
            </div>
          </fieldset>

          <div className="grid gap-10 sm:grid-cols-2">
            <Field label="Full name" name="name" required />
            <Field label="Email" name="email" type="email" required />
            <Field label="Company" name="company" />
            <Field label="Country" name="country" />
          </div>
          <Field label="Message" name="message" required textarea />

          {status === "error" && (
            <p role="alert" className="text-sm text-red-700">
              {error}
            </p>
          )}
          <Button type="submit" variant="outline" disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : "Send enquiry"}
          </Button>
        </motion.form>
      )}
    </AnimatePresence>
  );
}