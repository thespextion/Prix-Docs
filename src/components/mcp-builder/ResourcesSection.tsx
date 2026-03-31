"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Plus, FolderOpen, Trash2 } from "lucide-react";
import type { McpResource } from "@/types/mcp";
import type { BuilderAction } from "@/lib/mcp-builder-reducer";

const inputClass =
  "w-full rounded-lg border border-border bg-elevated px-3 py-2 text-sm text-text-primary placeholder:text-text-subtle focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent";

export function ResourcesSection({
  resources,
  dispatch,
}: {
  resources: McpResource[];
  dispatch: React.Dispatch<BuilderAction>;
}) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-text-subtle">
          <FolderOpen className="h-4 w-4" />
          Resources
          {resources.length > 0 && (
            <span className="rounded-full bg-accent/10 px-2 py-0.5 text-xs font-normal text-accent">
              {resources.length}
            </span>
          )}
        </h3>
        <button
          onClick={() => dispatch({ type: "ADD_RESOURCE" })}
          className="inline-flex items-center gap-1.5 rounded-lg bg-accent/10 px-3 py-1.5 text-xs font-medium text-accent transition-colors hover:bg-accent/20"
        >
          <Plus className="h-3.5 w-3.5" />
          Add Resource
        </button>
      </div>

      <AnimatePresence mode="popLayout">
        {resources.map((resource) => (
          <motion.div
            key={resource.id}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="rounded-xl border border-border bg-card p-4 space-y-3"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1 space-y-3">
                <input
                  type="text"
                  className={inputClass}
                  placeholder="Resource name"
                  value={resource.name}
                  onChange={(e) =>
                    dispatch({
                      type: "UPDATE_RESOURCE",
                      id: resource.id,
                      payload: { name: e.target.value },
                    })
                  }
                  aria-label="Resource name"
                />
                <input
                  type="text"
                  className={inputClass}
                  placeholder="URI template (e.g. weather://current/{city})"
                  value={resource.uriTemplate}
                  onChange={(e) =>
                    dispatch({
                      type: "UPDATE_RESOURCE",
                      id: resource.id,
                      payload: { uriTemplate: e.target.value },
                    })
                  }
                  aria-label="URI template"
                />
                <input
                  type="text"
                  className={inputClass}
                  placeholder="Description"
                  value={resource.description}
                  onChange={(e) =>
                    dispatch({
                      type: "UPDATE_RESOURCE",
                      id: resource.id,
                      payload: { description: e.target.value },
                    })
                  }
                  aria-label="Resource description"
                />
              </div>
              <button
                onClick={() =>
                  dispatch({ type: "REMOVE_RESOURCE", id: resource.id })
                }
                className="mt-1 rounded-md p-2 text-text-subtle transition-colors hover:text-red-400"
                aria-label="Remove resource"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      {resources.length === 0 && (
        <p className="rounded-lg border border-dashed border-border p-6 text-center text-sm text-text-subtle">
          No resources yet. Resources expose data to MCP clients.
        </p>
      )}
    </div>
  );
}
