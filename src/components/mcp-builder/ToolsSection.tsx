"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Plus, Wrench } from "lucide-react";
import type { McpTool } from "@/types/mcp";
import type { BuilderAction } from "@/lib/mcp-builder-reducer";
import { ToolEditor } from "./ToolEditor";

export function ToolsSection({
  tools,
  dispatch,
}: {
  tools: McpTool[];
  dispatch: React.Dispatch<BuilderAction>;
}) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-text-subtle">
          <Wrench className="h-4 w-4" />
          Tools
          {tools.length > 0 && (
            <span className="rounded-full bg-accent/10 px-2 py-0.5 text-xs font-normal text-accent">
              {tools.length}
            </span>
          )}
        </h3>
        <button
          onClick={() => dispatch({ type: "ADD_TOOL" })}
          className="inline-flex items-center gap-1.5 rounded-lg bg-accent/10 px-3 py-1.5 text-xs font-medium text-accent transition-colors hover:bg-accent/20"
        >
          <Plus className="h-3.5 w-3.5" />
          Add Tool
        </button>
      </div>

      <AnimatePresence mode="popLayout">
        {tools.map((tool) => (
          <motion.div
            key={tool.id}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
          >
            <ToolEditor tool={tool} dispatch={dispatch} />
          </motion.div>
        ))}
      </AnimatePresence>

      {tools.length === 0 && (
        <p className="rounded-lg border border-dashed border-border p-6 text-center text-sm text-text-subtle">
          No tools yet. Add one or load a template.
        </p>
      )}
    </div>
  );
}
