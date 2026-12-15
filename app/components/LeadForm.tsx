"use client";

import { useState, type FormEvent, type ReactNode } from "react";

/** Preview-only form: shows a thank-you note, sends nothing (as in the original design). */
export default function LeadForm({ children }: { children: ReactNode }) {
  const [msg, setMsg] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const name = (form.querySelector("input") as HTMLInputElement | null)?.value || "there";
    setMsg(`Thanks, ${name}. This is a preview form, so nothing was sent yet. It needs to be connected before launch.`);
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
