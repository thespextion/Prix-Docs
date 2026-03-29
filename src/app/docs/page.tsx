import { commands } from "@/lib/commands";
import { CommandCard } from "@/components/docs/CommandCard";
import { Sidebar } from "@/components/layout/Sidebar";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Documentation — Prix CLI",
  description: "Complete command reference for Prix CLI",
};

export default function DocsPage() {
  return (
    <div className="flex min-h-[calc(100vh-73px)]">
      <div className="hidden lg:block">
        <Sidebar />
      </div>
      <div className="flex-1 px-6 py-10 md:px-12">
        <div className="mx-auto max-w-4xl">
          <h1 className="text-3xl font-bold text-text-primary">
            Command Reference
          </h1>
          <p className="mt-2 text-text-muted">
            All 11 Prix CLI commands at a glance. Click any command for full details.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {commands.map((cmd) => (
              <CommandCard key={cmd.slug} command={cmd} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
