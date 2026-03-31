"use client";

import { motion } from "framer-motion";
import { Cloud, Database, Search } from "lucide-react";
import { mcpTemplates, type McpTemplate } from "@/lib/mcp-templates";
import type { McpBuilderState } from "@/types/mcp";

const iconMap = {
  cloud: Cloud,
  database: Database,
  search: Search,
} as const;

export function TemplateSelector({
  onLoad,
}: {
  onLoad: (state: McpBuilderState) => void;
}) {
  return (
    <div className="flex flex-wrap gap-3">
      {mcpTemplates.map((tpl, i) => (
        <TemplateCard key={tpl.id} template={tpl} index={i} onLoad={onLoad} />
      ))}
    </div>
  );
}

function TemplateCard({
  template,
  index,
  onLoad,
}: {
  template: McpTemplate;
  index: number;
  onLoad: (state: McpBuilderState) => void;
}) {
  const Icon = iconMap[template.icon];

  return (
    <motion.button
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      onClick={() => onLoad(template.state)}
      className="flex flex-1 min-w-[160px] items-center gap-3 rounded-xl border border-border bg-card p-4 text-left transition-colors hover:border-accent/50 hover:bg-elevated"
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10">
        <Icon className="h-5 w-5 text-accent" />
      </div>
      <div>
        <div className="text-sm font-semibold text-text-primary">
          {template.name}
        </div>
        <div className="text-xs text-text-muted">{template.description}</div>
      </div>
    </motion.button>
  );
}
