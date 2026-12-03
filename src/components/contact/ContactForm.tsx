"use client";

import { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  Mail,
  Send,
} from "lucide-react";
import { profile } from "@/data/profile";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const initialState: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "sent" | "mailtoReady" | "error"
  >("idle");
  const [statusMessage, setStatusMessage] = useState<string>("");
  const [copied, setCopied] = useState(false);

  const hasBackend = Boolean(profile.contact.formEndpoint);

  function validate(values: FormState): FormErrors {
    const nextErrors: FormErrors = {};
    if (values.name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (values.subject.trim().length < 3) {
      nextErrors.subject = "Please include a short subject.";
    }
    if (values.message.trim().length < 10) {
      nextErrors.message = "Message should be at least 10 characters long.";
    }
    return nextErrors;
  }

  function buildMailtoUrl(values: FormState): string {
    return `mailto:${profile.contact.email}?subject=${encodeURIComponent(values.subject.trim())}&body=${encodeURIComponent(
      `From: ${values.name.trim()} (${values.email.trim()})\n\n${values.message.trim()}`
    )}`;
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    if (!profile.contact.formEndpoint) {
      setStatus("mailtoReady");
      setStatusMessage(
        `Your message is validated and ready. Click "Open in Email App" below to send directly to ${profile.contact.email}, or copy the formatted text.`
      );
      return;
    }

    setStatus("submitting");
    setStatusMessage("");

    try {
      const response = await fetch(profile.contact.formEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error("Submission failed");
      }

      setStatus("sent");
      setStatusMessage("Thank you! Your message has been sent.");
      setForm(initialState);
    } catch {
      setStatus("error");
      setStatusMessage(
        `Unable to deliver through the configured endpoint right now. Please email ${profile.contact.email} directly.`
      );
    }
  }

  async function handleCopyMessage() {
    const formatted = `To: ${profile.contact.email}\nName: ${form.name}\nEmail: ${form.email}\nSubject: ${form.subject}\n\n${form.message}`;
    await navigator.clipboard.writeText(formatted);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-2xl border border-slate-200/90 bg-white/90 p-6 sm:p-8 dark:border-slate-800/90 dark:bg-[#0b1121]/90"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
          Compose a Message
        </h2>
        <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
          {hasBackend ? "Direct API enabled" : "Validates & opens email draft"}
        </span>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-medium text-slate-700 dark:text-slate-300"
          >
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            aria-invalid={Boolean(errors.name)}
            placeholder="Your full name"
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-100"
          />
          {errors.name ? (
            <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-medium text-slate-700 dark:text-slate-300"
          >
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            aria-invalid={Boolean(errors.email)}
            placeholder="you@example.com"
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-100"
          />
          {errors.email ? (
            <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-subject"
          className="block text-sm font-medium text-slate-700 dark:text-slate-300"
        >
          Subject
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          value={form.subject}
          onChange={(e) => setForm({ ...form, subject: e.target.value })}
          aria-invalid={Boolean(errors.subject)}
          placeholder="Internship opportunity / Project collaboration"
          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-100"
        />
        {errors.subject ? (
          <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
            {errors.subject}
          </p>
        ) : null}
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-sm font-medium text-slate-700 dark:text-slate-300"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          aria-invalid={Boolean(errors.message)}
          placeholder="Write your message here..."
          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-100"
        />
        {errors.message ? (
          <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
            {errors.message}
          </p>
        ) : null}
      </div>

      {status === "sent" ? (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-800 dark:text-emerald-300"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p>{statusMessage}</p>
        </div>
      ) : null}

      {status === "mailtoReady" ? (
        <div
          role="status"
          className="space-y-3 rounded-xl border border-blue-500/30 bg-blue-500/10 p-4 text-sm text-slate-800 dark:text-slate-200"
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2
              className="mt-0.5 h-4 w-4 shrink-0 text-blue-500"
              aria-hidden="true"
            />
            <p>{statusMessage}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href={buildMailtoUrl(form)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-medium text-white hover:bg-blue-700"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              Open in Email App
            </a>
            <button
              type="button"
              onClick={handleCopyMessage}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-900 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            >
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              {copied ? "Copied!" : "Copy Message"}
            </button>
          </div>
        </div>
      ) : null}

      {status === "error" ? (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-700 dark:text-rose-300"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p>{statusMessage}</p>
        </div>
      ) : null}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 text-base font-semibold text-white shadow-sm transition-opacity hover:opacity-95 disabled:opacity-60"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        {status === "submitting"
          ? "Sending..."
          : hasBackend
            ? "Send Message"
            : "Prepare Email Draft"}
      </button>
    </form>
  );
}
