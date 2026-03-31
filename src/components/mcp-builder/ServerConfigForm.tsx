"use client";

import type { McpServerConfig } from "@/types/mcp";
import type { BuilderAction } from "@/lib/mcp-builder-reducer";

const inputClass =
  "w-full rounded-lg border border-border bg-elevated px-3 py-2 text-sm text-text-primary placeholder:text-text-subtle focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent";

const radioClass = (active: boolean) =>
  `flex-1 rounded-lg px-3 py-2 text-center text-sm font-medium transition-colors cursor-pointer ${
    active
      ? "bg-accent text-white"
      : "bg-elevated text-text-muted hover:text-text-primary"
  }`;

export function ServerConfigForm({
  config,
  dispatch,
}: {
  config: McpServerConfig;
  dispatch: React.Dispatch<BuilderAction>;
}) {
  const set = (payload: Partial<McpServerConfig>) =>
    dispatch({ type: "SET_CONFIG", payload });

  return (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold uppercase tracking-wider text-text-subtle">
        Server Config
      </h3>

      <div>
        <label htmlFor="server-name" className="mb-1 block text-sm text-text-muted">
          Name
        </label>
        <input
          id="server-name"
          type="text"
          className={inputClass}
          placeholder="my-mcp-server"
          value={config.serverName}
          onChange={(e) => set({ serverName: e.target.value })}
        />
      </div>

      <div>
        <label htmlFor="server-desc" className="mb-1 block text-sm text-text-muted">
          Description
        </label>
        <input
          id="server-desc"
          type="text"
          className={inputClass}
          placeholder="An MCP server that..."
          value={config.serverDescription}
          onChange={(e) => set({ serverDescription: e.target.value })}
        />
      </div>

      <fieldset>
        <legend className="mb-2 text-sm text-text-muted">Language</legend>
        <div className="flex gap-2 rounded-lg border border-border bg-card p-1">
          <button
            type="button"
            className={radioClass(config.language === "typescript")}
            onClick={() => set({ language: "typescript" })}
          >
            TypeScript
          </button>
          <button
            type="button"
            className={radioClass(config.language === "python")}
            onClick={() => set({ language: "python" })}
          >
            Python
          </button>
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-2 text-sm text-text-muted">Transport</legend>
        <div className="flex gap-2 rounded-lg border border-border bg-card p-1">
          <button
            type="button"
            className={radioClass(config.transport === "stdio")}
            onClick={() => set({ transport: "stdio" })}
          >
            stdio
          </button>
          <button
            type="button"
            className={radioClass(config.transport === "streamable-http")}
            onClick={() => set({ transport: "streamable-http" })}
          >
            Streamable HTTP
          </button>
        </div>
      </fieldset>
    </div>
  );
}
