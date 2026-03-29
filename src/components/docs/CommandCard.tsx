import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Command } from "@/types";

export function CommandCard({ command }: { command: Command }) {
  return (
    <Link
      href={`/docs/${command.slug}`}
      className="group flex flex-col rounded-xl border border-border bg-card p-6 transition-colors hover:border-accent/30"
    >
      <div className="flex items-center gap-2">
        <code className="font-mono text-lg font-semibold text-accent">
          {command.name}
        </code>
        {command.alias && (
          <span className="rounded-md bg-elevated px-2 py-0.5 text-xs text-text-subtle">
            alias: {command.alias}
          </span>
        )}
      </div>
      <p className="mt-2 flex-1 text-sm text-text-muted">
        {command.description}
      </p>
      <div className="mt-4 flex items-center gap-1 text-xs font-medium text-accent opacity-0 transition-opacity group-hover:opacity-100">
        View details <ArrowRight className="h-3 w-3" />
      </div>
    </Link>
  );
}
