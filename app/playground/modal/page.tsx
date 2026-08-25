"use client";

import { useState } from "react";
import Modal from "./Modal";

export default function ModalDemo() {
  const [open, setOpen] = useState(false);

  return (
    <main className="min-h-screen p-8">
      <h1 className="text-3xl font-bold">
        Accessible Modal
      </h1>

      <p className="mt-3">
        Test this component using only the keyboard.
      </p>

      <button
        type="button"
        onClick={() => setOpen(true)}
        className="mt-6 rounded bg-black px-5 py-3 text-white"
      >
        Open Modal
      </button>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
      />
    </main>
  );
}