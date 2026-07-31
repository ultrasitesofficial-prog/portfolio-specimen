"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState, type FormEvent } from "react";
import { Reveal } from "@/components/motion/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import Magnetic from "@/components/ui/Magnetic";
import { site } from "@/lib/site";
import { cn, EASE } from "@/lib/utils";

type Status = "idle" | "sending" | "sent";
type Errors = Partial<Record<"name" | "email" | "message", string>>;

function validateField(field: keyof Errors, value: string): string | undefined {
  const v = value.trim();
  if (field === "name" && v.length < 2) return "Please enter your name.";
  if (field === "email" && !/^\S+@\S+\.\S+$/.test(v))
    return "Enter a valid email address.";
  if (field === "message" && v.length < 10)
    return "Tell us a little more — at least 10 characters.";
  return undefined;
}

function Field({
  id,
  label,
  error,
  textarea = false,
  type = "text",
  onBlurValidate,
}: {
  id: keyof Errors;
  label: string;
  error?: string;
  textarea?: boolean;
  type?: string;
  onBlurValidate: (field: keyof Errors, value: string) => void;
}) {
  const shared = cn(
    "peer w-full rounded-xl border bg-white/[0.04] px-4 pb-3 pt-6 text-sm text-fg outline-none transition-[border-color,background-color] duration-300 placeholder-transparent",
    "focus:bg-white/[0.06]",
    error
      ? "border-red-400/60 focus:border-red-400"
      : "border-line hover:border-line-strong focus:border-accent",
  );
  const labelClasses = cn(
    "pointer-events-none absolute left-4 top-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition-all duration-300",
    "peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-sm peer-placeholder-shown:font-normal peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal",
    "peer-focus:top-2 peer-focus:translate-y-0 peer-focus:text-[11px] peer-focus:font-semibold peer-focus:uppercase peer-focus:tracking-[0.14em]",
    error ? "text-red-300" : "text-faint peer-focus:text-accent",
  );

  return (
    <div className="relative">
      {textarea ? (
        <textarea
          id={id}
          name={id}
          rows={5}
          placeholder={label}
          className={cn(shared, "resize-none")}
          onBlur={(e) => onBlurValidate(id, e.target.value)}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
        />
      ) : (
        <input
          id={id}
          name={id}
          type={type}
          placeholder={label}
          className={shared}
          onBlur={(e) => onBlurValidate(id, e.target.value)}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
        />
      )}
      <label
        htmlFor={id}
        className={cn(labelClasses, textarea && "peer-placeholder-shown:top-6 peer-placeholder-shown:translate-y-0")}
      >
        {label}
      </label>
      <AnimatePresence>
        {error && (
          <motion.p
            id={`${id}-error`}
            role="alert"
            initial={{ opacity: 0, height: 0, marginTop: 0 }}
            animate={{ opacity: 1, height: "auto", marginTop: 6 }}
            exit={{ opacity: 0, height: 0, marginTop: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="overflow-hidden pl-1 text-xs text-red-300"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});

  const onBlurValidate = (field: keyof Errors, value: string) =>
    setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }));

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const next: Errors = {};
    (["name", "email", "message"] as const).forEach((field) => {
      const err = validateField(field, String(data.get(field) ?? ""));
      if (err) next[field] = err;
    });
    setErrors(next);
    if (Object.values(next).some(Boolean)) return;

    setStatus("sending");
    // No backend wired yet — simulate the round-trip. Swap this block
    // for a POST to an API route or form service when ready.
    await new Promise((r) => setTimeout(r, 1200));
    setStatus("sent");
    form.reset();
  };

  return (
    <section id="contact" className="violet-field scroll-mt-24 py-28 md:py-36">
      <div className="container-x">
        <SectionHeading
          index="07"
          eyebrow="Contact"
          title="Be our founding client."
          description="Tell us about the project — the goal, the timeline, the thing that isn't working today. We reply within two working days."
        />

        <div className="grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
          <div>
            <Reveal>
              <p className="eyebrow">Prefer email?</p>
              <a
                href={`mailto:${site.email}`}
                className="link-underline mt-3 inline-block break-all text-xl font-bold tracking-tight text-fg md:text-2xl"
              >
                {site.email}
              </a>
            </Reveal>
            <Reveal delay={0.12} className="mt-10 space-y-4">
              {[
                ["Availability", site.availability],
                ["Response time", "Within 48 hours"],
                ["Base", "Beirut · working worldwide"],
              ].map(([k, v]) => (
                <div
                  key={k}
                  className="flex items-center justify-between border-b border-line pb-4 text-sm"
                >
                  <span className="text-muted">{k}</span>
                  <span className="font-medium text-fg">{v}</span>
                </div>
              ))}
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-line bg-night/40 p-6 md:p-9">
              <AnimatePresence mode="wait">
                {status === "sent" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: EASE }}
                    className="flex min-h-[380px] flex-col items-center justify-center text-center"
                  >
                    <svg viewBox="0 0 64 64" className="size-20 text-accent" aria-hidden>
                      <motion.circle
                        cx="32" cy="32" r="28"
                        fill="none" stroke="currentColor" strokeWidth="2"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                      />
                      <motion.path
                        d="M21 33.5 29 41l14.5-16"
                        fill="none" stroke="currentColor" strokeWidth="3"
                        strokeLinecap="round" strokeLinejoin="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.5, delay: 0.55, ease: "easeOut" }}
                      />
                    </svg>
                    <motion.h3
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4, duration: 0.5, ease: EASE }}
                      className="mt-6 text-2xl font-bold tracking-tight"
                    >
                      Message sent
                    </motion.h3>
                    <motion.p
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5, duration: 0.5, ease: EASE }}
                      className="mt-2 max-w-xs text-sm text-muted"
                    >
                      Thanks for reaching out — we&apos;ll get back to you at the
                      address you left.
                    </motion.p>
                    <motion.button
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.7 }}
                      type="button"
                      onClick={() => setStatus("idle")}
                      className="mt-8 rounded-full border border-line-strong px-6 py-2.5 text-xs font-semibold transition-colors duration-300 hover:border-accent hover:bg-white/5"
                    >
                      Send another message
                    </motion.button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={onSubmit}
                    noValidate
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.35 }}
                    className="space-y-5"
                  >
                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field id="name" label="Your name" error={errors.name} onBlurValidate={onBlurValidate} />
                      <Field id="email" label="Email" type="email" error={errors.email} onBlurValidate={onBlurValidate} />
                    </div>
                    <Field id="message" label="About the project" textarea error={errors.message} onBlurValidate={onBlurValidate} />
                    <Magnetic strength={0.2} className="block">
                      <button
                        type="submit"
                        disabled={status === "sending"}
                        className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-fg px-7 py-4 text-sm font-semibold text-ink transition-colors duration-300 hover:bg-gold disabled:opacity-80"
                      >
                        {status === "sending" && (
                          <motion.span
                            aria-hidden
                            className="size-4 rounded-full border-2 border-ink/30 border-t-ink"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                          />
                        )}
                        {status === "sending" ? "Sending…" : "Send message"}
                      </button>
                    </Magnetic>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
