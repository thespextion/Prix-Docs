"use client";

import { useState } from "react";
import { Download, RotateCcw } from "lucide-react";
import type { McpBuilderState } from "@/types/mcp";
import { generateAllFiles } from "@/lib/mcp-codegen";
import { downloadAsZip } from "@/lib/mcp-zip";

export function ExportActions({
  state,
  onReset,
}: {
  state: McpBuilderState;
  onReset: () => void;
}) {
  const [downloading, setDownloading] = useState(false);

  const handleDownload = async () => {
    setDownloading(true);
    try {
      const files = generateAllFiles(state);
      const name = state.config.serverName || "my-mcp-server";
      const kebab = name
        .replace(/[^a-zA-Z0-9-]/g, "-")
        .replace(/-+/g, "-")
        .replace(/^-|-$/g, "")
        .toLowerCase() || "mcp-server";
      await downloadAsZip(files, kebab);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="flex gap-2">
      <button
        onClick={handleDownload}
        disabled={downloading}
        className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover disabled:opacity-50"
      >
        <Download className="h-4 w-4" />
        {downloading ? "Generating..." : "Download ZIP"}
      </button>
      <button
        onClick={onReset}
        className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-sm text-text-muted transition-colors hover:border-accent/30 hover:text-text-primary"
        aria-label="Reset builder"
      >
        <RotateCcw className="h-4 w-4" />
      </button>
    </div>
  );
}
