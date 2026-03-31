"use client";

import { useReducer, useDeferredValue } from "react";
import { motion } from "framer-motion";
import { builderReducer, initialState } from "@/lib/mcp-builder-reducer";
import type { McpBuilderState } from "@/types/mcp";
import { TemplateSelector } from "./TemplateSelector";
import { ServerConfigForm } from "./ServerConfigForm";
import { ToolsSection } from "./ToolsSection";
import { ResourcesSection } from "./ResourcesSection";
import { CodePreview } from "./CodePreview";
import { ExportActions } from "./ExportActions";

export function McpBuilderPage() {
  const [state, dispatch] = useReducer(builderReducer, initialState);
  const deferredState = useDeferredValue(state);

  const handleLoadTemplate = (template: McpBuilderState) => {
    dispatch({ type: "LOAD_TEMPLATE", payload: template });
  };

  const handleReset = () => {
    dispatch({ type: "RESET" });
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-text-primary md:text-4xl">
          MCP Server Builder
        </h1>
        <p className="mt-2 text-text-muted">
          Visually design MCP servers and export ready-to-run project code.
        </p>
      </motion.div>

      {/* Templates */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="mb-8"
      >
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-text-subtle">
          Start from a template
        </h2>
        <TemplateSelector onLoad={handleLoadTemplate} />
      </motion.div>

      {/* Split layout */}
      <div className="flex flex-col gap-6 lg:flex-row">
        {/* Form panel */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="w-full space-y-6 lg:w-[55%]"
        >
          <ServerConfigForm config={state.config} dispatch={dispatch} />
          <ToolsSection tools={state.tools} dispatch={dispatch} />
          <ResourcesSection resources={state.resources} dispatch={dispatch} />
        </motion.div>

        {/* Preview panel */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="w-full space-y-4 lg:sticky lg:top-20 lg:w-[45%] lg:self-start"
        >
          <CodePreview state={deferredState} />
          <ExportActions state={state} onReset={handleReset} />
        </motion.div>
      </div>
    </div>
  );
}
