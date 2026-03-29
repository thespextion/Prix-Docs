"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

const tabs = [
  { label: "npm", command: "npm install -g @spextion/prix" },
  { label: "bun", command: "bun add -g @spextion/prix" },
  { label: "npx", command: "npx @spextion/prix" },
];

export function Installation() {
  const [activeTab, setActiveTab] = useState(0);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(tabs[activeTab].command);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="py-20">
      <div className="mx-auto max-w-2xl px-6 text-center">
        <h2 className="text-3xl font-bold text-text-primary">Installation</h2>
        <p className="mt-3 text-text-muted">
          Get started in seconds with npm, bun, or npx
        </p>

        <div className="mt-8 overflow-hidden rounded-xl border border-border bg-card">
          {/* Tabs */}
          <div className="flex border-b border-border">
            {tabs.map((tab, i) => (
              <button
                key={tab.label}
                onClick={() => setActiveTab(i)}
                className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
                  activeTab === i
                    ? "bg-elevated text-accent"
                    : "text-text-muted hover:text-text-primary"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Command */}
          <div className="flex items-center justify-between px-5 py-4">
            <code className="font-mono text-sm text-text-primary">
              <span className="text-accent">$</span> {tabs[activeTab].command}
            </code>
            <button
              onClick={handleCopy}
              className="rounded-md p-2 text-text-subtle transition-colors hover:bg-elevated hover:text-text-primary"
              aria-label="Copy command"
            >
              {copied ? (
                <Check className="h-4 w-4 text-green-400" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
