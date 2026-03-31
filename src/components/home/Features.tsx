"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  FileCode2,
  FolderTree,
  History,
  FileText,
  Trash2,
  Terminal,
  Search,
  Blocks,
  Code2,
  Download,
  Layers,
} from "lucide-react";

const cliFeatures = [
  { icon: FolderTree, title: "Project Analysis", description: "Analyze your project structure and dependencies in seconds" },
  { icon: BarChart3, title: "Line Counter", description: "Count lines of code across multiple languages and directories" },
  { icon: Terminal, title: "Command Aliases", description: "Save and manage custom command aliases for faster workflows" },
  { icon: FileText, title: "File Generation", description: "Generate README, LICENSE, .gitignore, and snippet files instantly" },
  { icon: History, title: "Shell History", description: "Search and re-execute commands from your shell history" },
  { icon: Trash2, title: "Project Cleanup", description: "Remove build artifacts and cache directories with one command" },
  { icon: Search, title: "TODO Finder", description: "Find TODO, FIXME, HACK, and BUG comments across your codebase" },
  { icon: FileCode2, title: "Code Snippets", description: "Create starter snippet files in JavaScript, TypeScript, Python, or Java" },
];

const mcpFeatures = [
  { icon: Blocks, title: "Visual Designer", description: "Define MCP tools, parameters, and resources through an interactive form" },
  { icon: Code2, title: "TypeScript & Python", description: "Generate production-ready server code using official MCP SDK patterns" },
  { icon: Download, title: "Export as ZIP", description: "Download a complete project with package.json, tsconfig, README, and more" },
  { icon: Layers, title: "Starter Templates", description: "Load pre-built templates for Weather API, Database Query, or File Search" },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" as const } },
};

export function Features() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-6">
        {/* CLI Features */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-text-muted">
            <Terminal className="h-3.5 w-3.5 text-accent" />
            Prix CLI
          </div>
          <h2 className="mt-4 text-3xl font-bold text-text-primary">
            11 Commands for Your Workflow
          </h2>
          <p className="mt-3 text-text-muted">
            Everything you need to analyze, generate, and manage projects from the terminal.
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {cliFeatures.map((feature) => (
            <motion.div
              key={feature.title}
              variants={item}
              className="group rounded-xl border border-border bg-card p-6 transition-colors hover:border-accent/30"
            >
              <feature.icon className="h-8 w-8 text-accent" />
              <h3 className="mt-4 font-semibold text-text-primary">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm text-text-muted">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* MCP Builder Features */}
        <div className="mt-24 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
            <Blocks className="h-3.5 w-3.5" />
            MCP Builder
          </div>
          <h2 className="mt-4 text-3xl font-bold text-text-primary">
            Build MCP Servers Visually
          </h2>
          <p className="mt-3 text-text-muted">
            Design Model Context Protocol servers and export production-ready code — no boilerplate.
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {mcpFeatures.map((feature) => (
            <motion.div
              key={feature.title}
              variants={item}
              className="group rounded-xl border border-accent/20 bg-gradient-to-br from-accent/5 to-card p-6 transition-colors hover:border-accent/30"
            >
              <feature.icon className="h-8 w-8 text-accent" />
              <h3 className="mt-4 font-semibold text-text-primary">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm text-text-muted">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
