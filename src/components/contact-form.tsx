import React, { useState } from "react";
import { Send } from "lucide-react";
import { contact, site } from "@/content";

type Status = { kind: "idle" | "sending" | "ok" | "bad"; text: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Posts to the Formspree endpoint set in content.ts. If that endpoint is
 * blanked out, it falls back to opening the visitor's mail client instead.
 */
export function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle", text: contact.note });
  const [bad, setBad] = useState<Record<string, boolean>>({});

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);

    const data = {
      name: String(fd.get("name") ?? "").trim(),
      email: String(fd.get("email") ?? "").trim(),
      subject: String(fd.get("subject") ?? ""),
      message: String(fd.get("message") ?? "").trim(),
    };

    const problems: Record<string, boolean> = {
      name: data.name.length < 2,
      email: !EMAIL_RE.test(data.email),
      message: data.message.length < 5,
    };
    setBad(problems);

    if (Object.values(problems).some(Boolean)) {
      setStatus({ kind: "bad", text: "Check the highlighted fields." });
      return;
    }

    // Honeypot: bots fill every field they find, humans can't see this one.
    if (String(fd.get("_gotcha") ?? "")) {
      form.reset();
      return;
    }

    if (!contact.endpoint) {
      // No endpoint configured: hand off to the visitor's mail client.
      const subj = `[${site.name}] ${data.subject}`;
      const body = `${data.message}\n\n— ${data.name}\n${data.email}`;
      window.location.href =
        `mailto:${site.email}?subject=${encodeURIComponent(subj)}` +
        `&body=${encodeURIComponent(body)}`;
      setStatus({ kind: "ok", text: "Opening your email app…" });
      return;
    }

    setStatus({ kind: "sending", text: "Sending…" });

    try {
      const res = await fetch(contact.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        // _subject gives the notification email a useful subject line rather
        // than "New submission".
        body: JSON.stringify({
          ...data,
          _subject: `[${site.name}] ${data.subject} — ${data.name}`,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setBad({});
      setStatus({
        kind: "ok",
        text: "Sent. We'll come back to you within one working day.",
      });
    } catch {
      setStatus({
        kind: "bad",
        text: `That didn't go through — email ${site.email} instead.`,
      });
    }
  }

  const fieldClass = (name: string) =>
    `w-full bg-background border px-4 py-3 font-mono text-sm text-foreground rounded-none transition-colors placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary ${
      bad[name] ? "border-destructive" : "border-border"
    }`;

  const noteColor =
    status.kind === "bad"
      ? "text-destructive"
      : status.kind === "ok"
        ? "text-secondary"
        : "text-muted-foreground";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div>
        <label
          htmlFor="f-name"
          className="block font-mono text-xs text-muted-foreground uppercase tracking-widest mb-2"
        >
          Name
        </label>
        <input id="f-name" name="name" type="text" autoComplete="name" className={fieldClass("name")} />
      </div>

      <div>
        <label
          htmlFor="f-email"
          className="block font-mono text-xs text-muted-foreground uppercase tracking-widest mb-2"
        >
          Email
        </label>
        <input id="f-email" name="email" type="email" autoComplete="email" className={fieldClass("email")} />
      </div>

      <div>
        <label
          htmlFor="f-subject"
          className="block font-mono text-xs text-muted-foreground uppercase tracking-widest mb-2"
        >
          What's this about
        </label>
        <select id="f-subject" name="subject" className={fieldClass("subject")}>
          {contact.subjects.map((subject) => (
            <option key={subject} value={subject}>
              {subject}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="f-message"
          className="block font-mono text-xs text-muted-foreground uppercase tracking-widest mb-2"
        >
          Message
        </label>
        <textarea id="f-message" name="message" rows={5} className={`${fieldClass("message")} resize-y`} />
      </div>

      {/* Spam trap — hidden from people, irresistible to bots. */}
      <input
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] w-px h-px opacity-0"
      />

      <button
        type="submit"
        disabled={status.kind === "sending"}
        className="group w-full inline-flex items-center justify-center gap-2 px-8 py-4 font-mono font-bold text-sm text-background bg-primary hover:bg-white transition-colors rounded-none box-glow disabled:opacity-60 disabled:cursor-not-allowed uppercase tracking-wider"
      >
        {status.kind === "sending" ? "Sending…" : "Send it"}
        <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
      </button>

      <p role="status" aria-live="polite" className={`text-xs leading-relaxed ${noteColor}`}>
        {status.text}
      </p>
    </form>
  );
}
