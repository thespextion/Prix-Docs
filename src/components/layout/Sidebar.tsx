"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { commands } from "@/lib/commands";
import { ChevronRight } from "lucide-react";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 shrink-0 border-r border-border">
      <nav className="sticky top-[73px] max-h-[calc(100vh-73px)] overflow-y-auto p-4">
        <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-text-subtle">
          Commands
        </h2>
        <ul className="space-y-1">
          {commands.map((cmd) => {
            const href = `/docs/${cmd.slug}`;
            const isActive = pathname === href;
            return (
              <li key={cmd.slug}>
                <Link
                  href={href}
                  className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors ${
                    isActive
                      ? "bg-accent/10 text-accent font-medium"
                      : "text-text-muted hover:bg-elevated hover:text-text-primary"
                  }`}
                >
                  <ChevronRight className={`h-3 w-3 ${isActive ? "text-accent" : "text-text-subtle"}`} />
                  <code className="font-mono">{cmd.name}</code>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
