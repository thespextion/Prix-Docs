import type { Command } from "@/types";

export const commands: Command[] = [
  {
    name: "alias",
    slug: "alias",
    alias: "a",
    description: "Save and manage command aliases",
    options: [
      { name: "--save", alias: "-s", type: "boolean", default: "false", description: "Save a new alias" },
      { name: "--clear", alias: "-c", type: "string", default: "—", description: "Clear all aliases or a specific one by name" },
    ],
    arguments: [],
    examples: [
      "prix alias              # List and select from saved aliases",
      "prix alias -s           # Save a new alias",
      "prix alias -c myalias   # Delete a specific alias",
      "prix alias -c           # Clear all aliases",
    ],
    notes: ["Config file: .prix_aliases.json in project root"],
  },
  {
    name: "analyze",
    slug: "analyze",
    description: "Analyze project structure and dependencies",
    options: [],
    arguments: [],
    examples: [
      "prix analyze",
    ],
    notes: [
      "Outputs file/directory counts (excludes node_modules and .git)",
      "Checks for: package.json, .git, README.md, LICENSE",
      "Shows total dependency count",
      "Provides suggestions for missing files",
    ],
  },
  {
    name: "cleanup",
    slug: "cleanup",
    description: "Clean up common build/cache directories",
    options: [
      { name: "--dry-run", alias: "-d", type: "boolean", default: "false", description: "Preview what would be deleted" },
    ],
    arguments: [],
    examples: [
      "prix cleanup            # Delete build/cache dirs",
      "prix cleanup -d         # Preview what would be deleted",
    ],
    notes: [
      "Targets: node_modules, dist, build, .next, coverage, .cache, out, .turbo",
    ],
  },
  {
    name: "count",
    slug: "count",
    description: "Count lines of code in your project",
    options: [
      { name: "--ext", alias: "-e", type: "string", default: "js,ts,jsx,tsx,py,java,cpp,c,go,rs", description: "File extensions to include" },
      { name: "--ignore", alias: "-i", type: "string", default: "node_modules,dist,build,.git", description: "Directories to ignore" },
    ],
    arguments: [
      { name: "dir", default: ".", description: "Directory to analyze" },
    ],
    examples: [
      "prix count              # Count all supported files",
      "prix count src          # Count in a specific directory",
      "prix count . -e js,ts   # Only count JS and TS",
    ],
  },
  {
    name: "gitignore",
    slug: "gitignore",
    description: "Generate a .gitignore file from templates",
    options: [],
    arguments: [
      { name: "template", default: "— (interactive)", description: "Template name: node, python, or java" },
    ],
    examples: [
      "prix gitignore          # Select template interactively",
      "prix gitignore node     # Generate Node.js .gitignore",
      "prix gitignore python   # Generate Python .gitignore",
    ],
  },
  {
    name: "history",
    slug: "history",
    description: "Show command history from your shell",
    options: [
      { name: "--limit", alias: "-l", type: "number", default: "50", description: "Number of commands to show" },
      { name: "--search", alias: "-s", type: "string", default: "—", description: "Search for commands containing text" },
      { name: "--interactive", alias: "-i", type: "boolean", default: "false", description: "Select and execute a command" },
    ],
    arguments: [],
    examples: [
      "prix history            # Show last 50 commands",
      "prix history -l 100     # Show last 100 commands",
      "prix history -s npm     # Search for commands with 'npm'",
      "prix history -i         # Interactive mode",
    ],
    notes: [
      "Windows: reads PowerShell/CMD history",
      "macOS/Linux: reads bash/zsh history",
    ],
  },
  {
    name: "license",
    slug: "license",
    description: "Generate a LICENSE file",
    options: [],
    arguments: [
      { name: "type", default: "— (interactive)", description: "License type (currently only MIT)" },
    ],
    examples: [
      "prix license            # Select license interactively",
      "prix license MIT        # Generate MIT license",
    ],
  },
  {
    name: "list",
    slug: "list",
    description: "List all available commands",
    options: [],
    arguments: [],
    examples: [
      "prix list               # Display all commands",
    ],
  },
  {
    name: "readme",
    slug: "readme",
    description: "Generate a README.md template",
    options: [],
    arguments: [],
    examples: [
      "prix readme             # Generate README.md",
    ],
    notes: [
      "Prompts for project name and description",
      "Generates sections: Features, Installation, Usage, API, Development, Contributing, License, Author",
    ],
  },
  {
    name: "snippet",
    slug: "snippet",
    description: "Create a code snippet file",
    options: [],
    arguments: [],
    examples: [
      "prix snippet            # Create a snippet file",
    ],
    notes: [
      "Prompts for snippet name and language",
      "Languages: JavaScript, TypeScript, Python, Java",
    ],
  },
  {
    name: "todo",
    slug: "todo",
    description: "Find TODO, FIXME, HACK, BUG, XXX comments in code",
    options: [
      { name: "--type", alias: "-t", type: "string", default: "TODO,FIXME,HACK,BUG,XXX", description: "Comment types to find" },
    ],
    arguments: [
      { name: "dir", default: ".", description: "Directory to search" },
    ],
    examples: [
      "prix todo               # Find all comment markers",
      "prix todo src           # Search only in src/",
      "prix todo . -t TODO,FIXME  # Specific types only",
    ],
    notes: [
      "Scans: .js, .ts, .jsx, .tsx, .py, .java, .cpp, .c, .go, .rs",
      "Ignores: node_modules, dist, build, .git",
    ],
  },
];

export function getCommandBySlug(slug: string): Command | undefined {
  return commands.find((cmd) => cmd.slug === slug);
}
