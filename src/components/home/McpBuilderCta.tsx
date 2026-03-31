"use client";

import { motion } from "framer-motion";
import { ArrowRight, Blocks, Code2, Download } from "lucide-react";
import Link from "next/link";

const highlights = [
  { icon: Blocks, text: "Visual tool & resource designer" },
  { icon: Code2, text: "TypeScript & Python code generation" },
  { icon: Download, text: "Export ready-to-run project as ZIP" },
];

export function McpBuilderCta() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="overflow-hidden rounded-2xl border border-accent/20 bg-gradient-to-br from-accent/5 via-card to-card"
        >
          <div className="flex flex-col items-center gap-8 p-8 md:flex-row md:p-12">
            {/* Left — text */}
            <div className="flex-1 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                <Blocks className="h-3.5 w-3.5" />
                New
              </div>
              <h2 className="text-2xl font-bold text-text-primary md:text-3xl">
                MCP Server Builder
              </h2>
              <p className="text-text-muted">
                Design Model Context Protocol servers visually — define tools,
                parameters, and resources, then export production-ready code
                instantly.
              </p>

              <ul className="space-y-2 pt-2">
                {highlights.map((h) => (
                  <li
                    key={h.text}
                    className="flex items-center gap-2 text-sm text-text-muted"
                  >
                    <h.icon className="h-4 w-4 text-accent" />
                    {h.text}
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <Link
                  href="/mcp-builder"
                  className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
                >
                  Open Builder
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right — mini code preview */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="w-full max-w-sm shrink-0"
            >
              <div className="overflow-hidden rounded-xl border border-border bg-[#0c0c0f] shadow-xl">
                <div className="flex items-center gap-2 border-b border-zinc-800 bg-[#1a1a1f] px-4 py-2">
                  <div className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                  <div className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                  <div className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                  <span className="ml-2 text-[10px] text-zinc-500">
                    src/index.ts
                  </span>
                </div>
                <pre className="p-4 font-mono text-[11px] leading-5 text-text-muted">
                  <span className="text-violet-400">import</span>
                  {" { McpServer } "}
                  <span className="text-violet-400">from</span>
                  {' "..sdk/server/mcp.js";\n'}
                  <span className="text-violet-400">import</span>
                  {" { z } "}
                  <span className="text-violet-400">from</span>
                  {' "zod";\n\n'}
                  {"server."}
                  <span className="text-sky-400">registerTool</span>
                  {"(\n"}
                  {'  '}
                  <span className="text-green-400">{'"get_weather"'}</span>
                  {",\n  {\n    inputSchema: {\n      city: z."}
                  <span className="text-sky-400">string</span>
                  {"(),\n    },\n  },\n  "}
                  <span className="text-violet-400">async</span>
                  {" ({ city }) => {\n    "}
                  <span className="text-zinc-600">{"// your logic"}</span>
                  {"\n  },\n);"}
                </pre>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
