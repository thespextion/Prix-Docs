"use client";

import { Trash2, Plus } from "lucide-react";
import type { McpTool, McpToolParameter } from "@/types/mcp";
import type { BuilderAction } from "@/lib/mcp-builder-reducer";

const inputClass =
  "w-full rounded-lg border border-border bg-elevated px-3 py-2 text-sm text-text-primary placeholder:text-text-subtle focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent";

export function ToolEditor({
  tool,
  dispatch,
}: {
  tool: McpTool;
  dispatch: React.Dispatch<BuilderAction>;
}) {
  const update = (payload: Partial<Pick<McpTool, "name" | "description">>) =>
    dispatch({ type: "UPDATE_TOOL", id: tool.id, payload });

  return (
    <div className="rounded-xl border border-border bg-card p-4 space-y-3">
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 space-y-3">
          <input
            type="text"
            className={inputClass}
            placeholder="Tool name (e.g. get_weather)"
            value={tool.name}
            onChange={(e) => update({ name: e.target.value })}
            aria-label="Tool name"
          />
          <input
            type="text"
            className={inputClass}
            placeholder="Description"
            value={tool.description}
            onChange={(e) => update({ description: e.target.value })}
            aria-label="Tool description"
          />
        </div>
        <button
          onClick={() => dispatch({ type: "REMOVE_TOOL", id: tool.id })}
          className="mt-1 rounded-md p-2 text-text-subtle transition-colors hover:text-red-400"
          aria-label="Remove tool"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      {/* Parameters */}
      <div className="space-y-2">
        <div className="text-xs font-medium uppercase tracking-wider text-text-subtle">
          Parameters
        </div>
        {tool.parameters.map((param) => (
          <ParameterRow
            key={param.id}
            param={param}
            toolId={tool.id}
            dispatch={dispatch}
          />
        ))}
        <button
          onClick={() => dispatch({ type: "ADD_PARAMETER", toolId: tool.id })}
          className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-border px-3 py-1.5 text-xs text-text-muted transition-colors hover:border-accent/50 hover:text-accent"
        >
          <Plus className="h-3 w-3" />
          Add Parameter
        </button>
      </div>
    </div>
  );
}

function ParameterRow({
  param,
  toolId,
  dispatch,
}: {
  param: McpToolParameter;
  toolId: string;
  dispatch: React.Dispatch<BuilderAction>;
}) {
  const update = (payload: Partial<McpToolParameter>) =>
    dispatch({ type: "UPDATE_PARAMETER", toolId, paramId: param.id, payload });

  return (
    <div className="flex flex-wrap items-center gap-2 rounded-lg border border-border/50 bg-elevated/50 p-2">
      <input
        type="text"
        className="flex-1 min-w-[100px] rounded-md border border-border bg-background px-2 py-1.5 text-xs text-text-primary placeholder:text-text-subtle focus:border-accent focus:outline-none"
        placeholder="name"
        value={param.name}
        onChange={(e) => update({ name: e.target.value })}
        aria-label="Parameter name"
      />
      <select
        className="rounded-md border border-border bg-background px-2 py-1.5 text-xs text-text-primary focus:border-accent focus:outline-none"
        value={param.type}
        onChange={(e) =>
          update({ type: e.target.value as McpToolParameter["type"] })
        }
        aria-label="Parameter type"
      >
        <option value="string">string</option>
        <option value="number">number</option>
        <option value="boolean">boolean</option>
      </select>
      <label className="flex items-center gap-1.5 text-xs text-text-muted">
        <input
          type="checkbox"
          checked={param.required}
          onChange={(e) => update({ required: e.target.checked })}
          className="accent-accent"
        />
        Required
      </label>
      <input
        type="text"
        className="flex-[2] min-w-[120px] rounded-md border border-border bg-background px-2 py-1.5 text-xs text-text-primary placeholder:text-text-subtle focus:border-accent focus:outline-none"
        placeholder="description"
        value={param.description}
        onChange={(e) => update({ description: e.target.value })}
        aria-label="Parameter description"
      />
      <button
        onClick={() =>
          dispatch({ type: "REMOVE_PARAMETER", toolId, paramId: param.id })
        }
        className="rounded-md p-1 text-text-subtle transition-colors hover:text-red-400"
        aria-label="Remove parameter"
      >
        <Trash2 className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
