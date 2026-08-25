"use client";

import { useState } from "react";

const tabs = [
  {
    id: "overview",
    label: "Overview",
    content: "This is the overview panel.",
  },
  {
    id: "details",
    label: "Details",
    content: "This is the details panel.",
  },
  {
    id: "settings",
    label: "Settings",
    content: "This is the settings panel.",
  },
];

export default function Tabs() {
  const [activeTab, setActiveTab] = useState("overview");

  function handleKeyDown(event: React.KeyboardEvent<HTMLButtonElement>) {
    const currentIndex = tabs.findIndex(
      (tab) => tab.id === activeTab
    );

    if (event.key === "ArrowRight") {
      event.preventDefault();

      const next =
        tabs[(currentIndex + 1) % tabs.length];

      setActiveTab(next.id);
      document.getElementById(`tab-${next.id}`)?.focus();
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();

      const previous =
        tabs[
          (currentIndex - 1 + tabs.length) % tabs.length
        ];

      setActiveTab(previous.id);
      document.getElementById(`tab-${previous.id}`)?.focus();
    }

    if (event.key === "Home") {
      event.preventDefault();
      setActiveTab(tabs[0].id);
      document.getElementById(`tab-${tabs[0].id}`)?.focus();
    }

    if (event.key === "End") {
      event.preventDefault();

      const last = tabs[tabs.length - 1];

      setActiveTab(last.id);
      document.getElementById(`tab-${last.id}`)?.focus();
    }
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label="Example tabs"
        className="flex gap-2 border-b"
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            id={`tab-${tab.id}`}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            aria-controls={`panel-${tab.id}`}
            tabIndex={activeTab === tab.id ? 0 : -1}
            onClick={() => setActiveTab(tab.id)}
            onKeyDown={handleKeyDown}
            className="px-4 py-3"
          >
            {tab.label}
          </button>
        ))}
      </div>

      {tabs.map((tab) =>
        activeTab === tab.id ? (
          <div
            key={tab.id}
            id={`panel-${tab.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${tab.id}`}
            tabIndex={0}
            className="p-5"
          >
            {tab.content}
          </div>
        ) : null
      )}
    </div>
  );
}