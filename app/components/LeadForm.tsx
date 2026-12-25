"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { useLang } from "../lib/i18n";

/** Preview-only form: shows a thank-you note, sends nothing (as in the original design). */
export default function LeadForm({ children }: { children: ReactNode }) {
  const { t } = useLang();
  // null until the form is submitted, then the name that was typed.
  const [sentBy, setSentBy] = useState<string | null>(null);
  const thanks = "Thanks, {name}. This is a preview form, so nothing was sent yet. It needs to be connected before launch.";
  const msg = sentBy === null ? "" : t(thanks, thanks).replace("{name}", () => sentBy);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const name = (form.querySelector("input") as HTMLInputElement | null)?.value;
    setSentBy(name || "");
    form.reset();
  }

  return (
    <form className="f" onSubmit={onSubmit}>
      {children}
      <div className={`ok${msg ? " show" : ""}`} role="status">
        {msg}
      </div>
    </form>
  );
}
