"use client";

import { useId, useMemo, useState } from "react";

type FormState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success" }
  | { status: "error"; message: string };

export function ContactForm() {
  const formId = useId();
  const errorId = useMemo(() => `${formId}-error`, [formId]);
  const [state, setState] = useState<FormState>({ status: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState({ status: "submitting" });

    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      message: String(formData.get("message") ?? ""),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;

      if (!res.ok || !data?.ok) {
        setState({
          status: "error",
          message: data?.error ?? "Something went wrong. Please try again.",
        });
        return;
      }

      form.reset();
      setState({ status: "success" });
    } catch {
      setState({ status: "error", message: "Network error. Please try again." });
    }
  }

  return (
    <form className="mt-6 grid gap-4" aria-label="Contact form" onSubmit={onSubmit}>
      {state.status === "success" ? (
        <div className="rounded-xl border border-black/10 bg-gradient-to-br from-indigo-50 to-cyan-50 p-4 text-sm">
          <p className="font-medium">Message sent.</p>
          <p className="mt-1 text-slate-600">Thanks for reaching out—we’ll reply soon.</p>
        </div>
      ) : null}

      {state.status === "error" ? (
        <div
          id={errorId}
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900"
        >
          {state.message}
        </div>
      ) : null}

      <label className="grid gap-1 text-sm">
        <span className="font-medium">Name</span>
        <input
          className="h-11 rounded-xl border border-black/10 bg-white px-3 outline-none focus:ring-4 focus:ring-[var(--ring)]"
          name="name"
          autoComplete="name"
          required
          disabled={state.status === "submitting"}
          aria-describedby={state.status === "error" ? errorId : undefined}
        />
      </label>
      <label className="grid gap-1 text-sm">
        <span className="font-medium">Email</span>
        <input
          className="h-11 rounded-xl border border-black/10 bg-white px-3 outline-none focus:ring-4 focus:ring-[var(--ring)]"
          name="email"
          type="email"
          autoComplete="email"
          required
          disabled={state.status === "submitting"}
          aria-describedby={state.status === "error" ? errorId : undefined}
        />
      </label>
      <label className="grid gap-1 text-sm">
        <span className="font-medium">Message</span>
        <textarea
          className="min-h-32 rounded-xl border border-black/10 bg-white px-3 py-2 outline-none focus:ring-4 focus:ring-[var(--ring)]"
          name="message"
          required
          disabled={state.status === "submitting"}
          aria-describedby={state.status === "error" ? errorId : undefined}
        />
      </label>
      <button
        type="submit"
        className="mt-2 inline-flex h-11 items-center justify-center rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 px-5 text-sm font-medium text-white shadow-sm hover:opacity-95 disabled:opacity-60 focus:outline-none focus-visible:ring-4 focus-visible:ring-[var(--ring)]"
        disabled={state.status === "submitting"}
      >
        {state.status === "submitting" ? "Sending…" : "Send"}
      </button>
    </form>
  );
}

