import { notFound } from "next/navigation";
import { commands, getCommandBySlug } from "@/lib/commands";
import { Sidebar } from "@/components/layout/Sidebar";
import { OptionTable } from "@/components/docs/OptionTable";
import { CodeBlock } from "@/components/docs/CodeBlock";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export function generateStaticParams() {
  return commands.map((cmd) => ({ slug: cmd.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const command = getCommandBySlug(slug);
  if (!command) return { title: "Not Found — Prix CLI" };
  return {
    title: `${command.name} — Prix CLI`,
    description: command.description,
  };
}

export default async function CommandDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const command = getCommandBySlug(slug);
  if (!command) notFound();

  return (
    <div className="flex min-h-[calc(100vh-73px)]">
      <div className="hidden lg:block">
        <Sidebar />
      </div>
      <div className="flex-1 px-6 py-10 md:px-12">
        <div className="mx-auto max-w-3xl">
          <Link
            href="/docs"
            className="mb-6 inline-flex items-center gap-1 text-sm text-text-muted transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" />
            All Commands
          </Link>

          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold text-text-primary">
              <code className="font-mono">{command.name}</code>
            </h1>
            {command.alias && (
              <span className="rounded-md bg-elevated px-2 py-1 text-sm text-text-subtle">
                alias: {command.alias}
              </span>
            )}
          </div>

          <p className="mt-3 text-lg text-text-muted">{command.description}</p>

          {/* Arguments */}
          {command.arguments.length > 0 && (
            <section className="mt-8">
              <h2 className="text-lg font-semibold text-text-primary">Arguments</h2>
              <div className="mt-3 overflow-x-auto rounded-lg border border-border">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-border bg-elevated">
                      <th className="px-4 py-3 font-medium text-text-muted">Argument</th>
                      <th className="px-4 py-3 font-medium text-text-muted">Default</th>
                      <th className="px-4 py-3 font-medium text-text-muted">Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    {command.arguments.map((arg) => (
                      <tr key={arg.name} className="border-b border-border last:border-b-0">
                        <td className="px-4 py-3">
                          <code className="text-accent">{arg.name}</code>
                        </td>
                        <td className="px-4 py-3">
                          <code className="text-text-subtle">{arg.default}</code>
                        </td>
                        <td className="px-4 py-3 text-text-muted">{arg.description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* Options */}
          {command.options.length > 0 && (
            <section className="mt-8">
              <h2 className="text-lg font-semibold text-text-primary">Options</h2>
              <div className="mt-3">
                <OptionTable options={command.options} />
              </div>
            </section>
          )}

          {/* Examples */}
          {command.examples.length > 0 && (
            <section className="mt-8">
              <h2 className="text-lg font-semibold text-text-primary">Examples</h2>
              <div className="mt-3">
                <CodeBlock>{command.examples.join("\n")}</CodeBlock>
              </div>
            </section>
          )}

          {/* Notes */}
          {command.notes && command.notes.length > 0 && (
            <section className="mt-8">
              <h2 className="text-lg font-semibold text-text-primary">Notes</h2>
              <ul className="mt-3 space-y-2">
                {command.notes.map((note, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-text-muted">
                    <span className="mt-1 block h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {note}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
