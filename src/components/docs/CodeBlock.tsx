"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

export function CodeBlock({ children }: { children: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(children);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="group relative overflow-hidden rounded-lg border border-border bg-card">
      <button
        onClick={handleCopy}
        className="absolute top-3 right-3 rounded-md p-1.5 text-text-subtle opacity-0 transition-all hover:bg-elevated hover:text-text-primary group-hover:opacity-100"
        aria-label="Copy code"
      >
        {copied ? (
          <Check className="h-4 w-4 text-green-400" />
        ) : (
          <Copy className="h-4 w-4" />
        )}
      </button>
      <pre className="overflow-x-auto p-4 font-mono text-sm leading-relaxed text-text-muted">
        {children}
      </pre>
    </div>
  );
}
