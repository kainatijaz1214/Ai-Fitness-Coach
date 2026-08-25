"use client";

import { useState } from "react";

export default function Disclosure() {
  const [open, setOpen] = useState(false);

  return (
    <section className="max-w-xl">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="disclosure-panel"
        onClick={() => setOpen((value) => !value)}
        className="flex w-full justify-between rounded border p-4 text-left font-semibold"
      >
        <span>What is an accessible disclosure?</span>
        <span aria-hidden="true">
          {open ? "−" : "+"}
        </span>
      </button>

      {open && (
        <div
          id="disclosure-panel"
          className="border border-t-0 p-4"
        >
          A disclosure allows users to show or hide additional
          information while keeping the interaction accessible
          to keyboard and assistive technology users.
        </div>
      )}
    </section>
  );
}