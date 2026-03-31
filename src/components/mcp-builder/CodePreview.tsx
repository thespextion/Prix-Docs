"use client";

import { useState, useMemo } from "react";
import { Copy, Check } from "lucide-react";
import type { McpBuilderState } from "@/types/mcp";
import { generateAllFiles } from "@/lib/mcp-codegen";

export function CodePreview({ state }: { state: McpBuilderState }) {
  const files = useMemo(() => generateAllFiles(state), [state]);
  const fileNames = Object.keys(files);
  const [activeTab, setActiveTab] = useState(0);
  const [copied, setCopied] = useState(false);

  // Reset tab if language changes and tab index is out of range
  const safeTab = activeTab >= fileNames.length ? 0 : activeTab;
  const activeFileName = fileNames[safeTab];
  const activeContent = files[activeFileName] || "";

  const handleCopy = async () => {
    await navigator.clipboard.writeText(activeContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-border bg-card">
      {/* Tabs */}
      <div className="flex overflow-x-auto border-b border-border">
        {fileNames.map((name, i) => (
          <button
            key={name}
            onClick={() => setActiveTab(i)}
            className={`whitespace-nowrap px-4 py-2.5 text-xs font-medium transition-colors ${
              safeTab === i
                ? "border-b-2 border-accent bg-elevated text-accent"
                : "text-text-muted hover:text-text-primary"
            }`}
          >
            {name}
          </button>
        ))}
      </div>

      {/* Code + copy button */}
      <div className="relative flex-1">
        <button
          onClick={handleCopy}
          className="absolute top-3 right-3 z-10 rounded-md p-1.5 text-text-subtle transition-all hover:bg-elevated hover:text-text-primary"
          aria-label="Copy code"
        >
          {copied ? (
            <Check className="h-4 w-4 text-green-400" />
          ) : (
            <Copy className="h-4 w-4" />
          )}
        </button>
        <pre className="max-h-[600px] overflow-auto p-4 font-mono text-xs leading-relaxed text-text-muted">
          {activeContent}
        </pre>
      </div>
    </div>
  );
}
