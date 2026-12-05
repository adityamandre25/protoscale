"use client";

import { useState, useRef, useEffect, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { Reveal } from "./Reveal";

const CATEGORIES = [
  "Software",
  "AI/ML",
  "Hardware",
  "IoT/Robotics",
  "Other",
] as const;

type CategoryOption = (typeof CATEGORIES)[number];

interface FormErrors {
  name?: string;
  email?: string;
  idea?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ProjectForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState<CategoryOption | "">("");
  const [idea, setIdea] = useState("");
  // Honeypot field for spam bots (kept off-screen, never visible to users)
  const [companyWebsite, setCompanyWebsite] = useState("");

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [serverError, setServerError] = useState("");
  const [submissionId, setSubmissionId] = useState("");

  // Track load time for bot-speed check & fingerprint for duplicate prevention
  const formLoadedAtRef = useRef<number>(0);
  const lastSubmittedFingerprintRef = useRef<string | null>(null);

  useEffect(() => {
    formLoadedAtRef.current = Date.now();
  }, []);

  function validate(): FormErrors {
    const nextErrors: FormErrors = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedIdea = idea.trim();

    if (!trimmedName || trimmedName.length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    if (!trimmedEmail || !EMAIL_REGEX.test(trimmedEmail)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!trimmedIdea || trimmedIdea.length < 15) {
      nextErrors.idea =
        "Tell us a bit more about what you want to build (at least 15 characters).";
    }
    return nextErrors;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const fingerprint = `${email.trim().toLowerCase()}::${idea.trim()}`;
    if (lastSubmittedFingerprintRef.current === fingerprint) {
      setStatus("error");
      setServerError(
        "This exact project inquiry was already submitted. We have your message — or edit your idea to send an update."
      );
      return;
    }

    setErrors({});
    setServerError("");
    setStatus("submitting");

    try {
      const response = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          category: category || undefined,
          idea: idea.trim(),
          companyWebsite,
          formLoadedAt: formLoadedAtRef.current,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        id?: string;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setStatus("error");
        setServerError(
          data.error ||
            "We couldn't deliver your submission right now. Please try again or email adityamandre133@gmail.com directly."
        );
        return;
      }

      lastSubmittedFingerprintRef.current = fingerprint;
      setSubmissionId(data.id ?? "");
      setStatus("success");
    } catch {
      setStatus("error");
      setServerError(
        "Network error while sending your inquiry. Please check your connection or email adityamandre133@gmail.com directly."
      );
    }
  }

  function handleReset() {
    setName("");
    setEmail("");
    setCategory("");
    setIdea("");
    setErrors({});
    setServerError("");
    setSubmissionId("");
    setStatus("idle");
    formLoadedAtRef.current = Date.now();
  }

  return (
    <section
      id="build-form"
      className="relative py-24 sm:py-32 border-b border-white/[0.08] bg-[#08090C]"
    >
      <div className="pointer-events-none absolute inset-0 bg-engineering-grid opacity-40" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[720px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.08)_0%,rgba(6,6,8,0)_70%)]" />

      <div className="relative mx-auto max-w-4xl px-6 sm:px-8">
        <Reveal>
          <div className="space-y-4 mb-12">
            <div className="font-mono text-xs uppercase tracking-[0.18em] text-[#60A5FA]">
              04 // Start A Build
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-white">
              Alright. What are we building?
            </h2>
            <p className="text-base sm:text-lg text-zinc-400">
              You don&apos;t need a technical specification. Just tell us
              what&apos;s on your mind.
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={100}>
          {status === "success" ? (
            <div
              role="status"
              aria-live="polite"
              className="rounded-2xl border border-emerald-500/30 bg-[#0B0F0E] p-8 sm:p-10 space-y-6"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <div className="space-y-2">
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                  Inquiry received.
                </h3>
                <p className="text-zinc-300 text-base leading-relaxed">
                  Thanks, <span className="text-white font-medium">{name}</span>
                  . Your project idea has been delivered to our engineering
                  team. We&apos;ll review it and reply to{" "}
                  <span className="text-white font-medium">{email}</span>.
                </p>
                {submissionId && (
                  <p className="font-mono text-xs text-zinc-500 pt-2">
                    REF // {submissionId}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm text-zinc-200 hover:border-white/30 hover:bg-white/[0.04] transition-colors"
              >
                Submit another idea
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-white/[0.09] bg-[#0B0C10]/95 p-6 sm:p-10 space-y-7 shadow-[0_24px_80px_-20px_rgba(0,0,0,0.85)]"
            >
              {/* Honeypot field — hidden from humans */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="companyWebsite">Company Website</label>
                <input
                  id="companyWebsite"
                  name="companyWebsite"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={companyWebsite}
                  onChange={(e) => setCompanyWebsite(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Name */}
                <div className="space-y-2">
                  <label
                    htmlFor="project-name"
                    className="block font-mono text-xs uppercase tracking-wider text-zinc-300"
                  >
                    Name <span className="text-[#60A5FA]">*</span>
                  </label>
                  <input
                    id="project-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    disabled={status === "submitting"}
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors({ ...errors, name: undefined });
                    }}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-white/10 bg-[#060608] px-4 py-3.5 text-sm sm:text-base text-white placeholder:text-zinc-600 focus:border-[#3B82F6] focus:outline-none focus:ring-1 focus:ring-[#3B82F6] transition-colors disabled:opacity-50"
                  />
                  {errors.name && (
                    <p className="text-xs text-red-400">{errors.name}</p>
                  )}
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label
                    htmlFor="project-email"
                    className="block font-mono text-xs uppercase tracking-wider text-zinc-300"
                  >
                    Email <span className="text-[#60A5FA]">*</span>
                  </label>
                  <input
                    id="project-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    disabled={status === "submitting"}
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email)
                        setErrors({ ...errors, email: undefined });
                    }}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-white/10 bg-[#060608] px-4 py-3.5 text-sm sm:text-base text-white placeholder:text-zinc-600 focus:border-[#3B82F6] focus:outline-none focus:ring-1 focus:ring-[#3B82F6] transition-colors disabled:opacity-50"
                  />
                  {errors.email && (
                    <p className="text-xs text-red-400">{errors.email}</p>
                  )}
                </div>
              </div>

              {/* Optional Category */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-wider text-zinc-300">
                    Category{" "}
                    <span className="text-zinc-500 normal-case">
                      (optional)
                    </span>
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map((option) => {
                    const selected = category === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        disabled={status === "submitting"}
                        onClick={() =>
                          setCategory(selected ? "" : option)
                        }
                        aria-pressed={selected}
                        className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium border transition-all disabled:opacity-50 ${
                          selected
                            ? "border-[#3B82F6] bg-[#3B82F6]/15 text-white shadow-[0_0_20px_-6px_rgba(59,130,246,0.6)]"
                            : "border-white/10 bg-[#060608] text-zinc-400 hover:border-white/25 hover:text-zinc-200"
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Project Idea */}
              <div className="space-y-2">
                <label
                  htmlFor="project-idea"
                  className="block font-mono text-xs uppercase tracking-wider text-zinc-300"
                >
                  Project idea <span className="text-[#60A5FA]">*</span>
                </label>
                <textarea
                  id="project-idea"
                  name="idea"
                  required
                  rows={6}
                  disabled={status === "submitting"}
                  value={idea}
                  onChange={(e) => {
                    setIdea(e.target.value);
                    if (errors.idea) setErrors({ ...errors, idea: undefined });
                  }}
                  placeholder="An app that..., a device that..., a system that..."
                  className="w-full rounded-xl border border-white/10 bg-[#060608] px-4 py-3.5 text-sm sm:text-base text-white placeholder:text-zinc-600 focus:border-[#3B82F6] focus:outline-none focus:ring-1 focus:ring-[#3B82F6] transition-colors resize-y min-h-[160px] disabled:opacity-50"
                />
                {errors.idea && (
                  <p className="text-xs text-red-400">{errors.idea}</p>
                )}
              </div>

              {/* Server Error Banner */}
              {status === "error" && serverError && (
                <div
                  role="alert"
                  className="flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3.5 text-sm text-red-200"
                >
                  <AlertCircle className="h-5 w-5 text-red-400 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p>{serverError}</p>
                    <p className="text-xs text-red-300/80">
                      Direct contact:{" "}
                      <a
                        href="mailto:adityamandre133@gmail.com"
                        className="underline hover:text-white"
                      >
                        adityamandre133@gmail.com
                      </a>
                    </p>
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-white px-8 py-4 text-sm sm:text-base font-medium text-[#060608] hover:bg-zinc-200 transition-all disabled:opacity-60 disabled:cursor-not-allowed shadow-[0_0_40px_-12px_rgba(255,255,255,0.4)]"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending to engineering...
                    </>
                  ) : (
                    <>
                      Let&apos;s build this
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </>
                  )}
                </button>

                <span className="font-mono text-xs text-zinc-500">
                  Direct to adityamandre133@gmail.com
                </span>
              </div>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
