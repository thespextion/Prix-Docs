# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Documentation website for [Prix CLI](https://github.com/thespextion/Prix) (`@spextion/prix`). Built as a separate repo, deployed independently.

## Development Commands

```bash
npm run dev          # Start dev server (Next.js 15, http://localhost:3000)
npm run build        # Production build
npm run start        # Serve production build
npm run lint         # Run ESLint
```

## Tech Stack

- **Framework**: Next.js 15 (App Router) + TypeScript
- **Styling**: Tailwind CSS 4
- **UI Libraries**: ReactBits (`react-bits`), Lucide React (`lucide-react`), Material UI (`@mui/material`, `@mui/icons-material`)
- **Animation**: Framer Motion (`framer-motion`), GSAP (`gsap`)
- **GitHub Data**: GitHub REST API (`https://api.github.com/repos/thespextion/Prix`)

## Architecture

Three routes: `/` (home), `/docs` (command index + `/docs/[slug]` per command), `/support`.

- `src/lib/commands.ts` — Central data source for all 11 Prix CLI commands. Docs pages render from this data.
- `src/lib/github.ts` — Server-side GitHub API fetcher. Uses ISR with `revalidate: 3600`.
- Components are organized by page (`components/home/`, `components/docs/`) plus shared layout (`components/layout/`) and primitives (`components/ui/`).

## Design System

- **Dark only** — no light mode
- **Palette**: Background `#09090b`, Card `#18181b`, Elevated `#27272a`, Border `#3f3f46`
- **Text**: Primary `#fafafa`, Muted `#a1a1aa`, Subtle `#71717a`
- **Accent**: Violet-500 `#8b5cf6` for links/buttons/highlights
- **Gradients**: Violet-to-purple for hero sections and CTAs
- **Typography**: Inter/Geist via `next/font`; `Fira Code` or `JetBrains Mono` for code blocks

### Component library choices

- ReactBits for animated/interactive elements
- Material UI for structured components (tables, chips, tooltips)
- Lucide React for **all** icons — do not mix icon libraries

## Coding Conventions

- Server Components by default — use `"use client"` only when browser APIs or interactivity are needed
- Named exports only, no default exports
- PascalCase for component files, camelCase for utility files
- Components max 150 lines — extract sub-components when exceeded
- TypeScript strict mode — no `any`

## Animation Guidelines

- **Framer Motion**: page transitions (`AnimatePresence`), hover/tap effects, staggered list reveals
- **GSAP**: scroll-based animations via `ScrollTrigger`
- Duration 0.3–0.5s, ease-out curves
- Respect `prefers-reduced-motion`

## GitHub API Integration

Fetch from `https://api.github.com/repos/thespextion/Prix` server-side with ISR (revalidate every 3600s). Display: stars, forks, open issues, latest release, license, language breakdown.

---

## Prix CLI Command Reference

Source data for documentation pages. All 11 commands below should be represented in `src/lib/commands.ts`.

### Global Options

| Option | Alias | Description |
| --- | --- | --- |
| `--help` | `-h` | Show help information |
| `--version` | `-v` | Show version number |

### 1. `alias` (alias: `a`)

Save and manage command aliases.

| Option | Alias | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `--save` | `-s` | boolean | `false` | Save a new alias |
| `--clear` | `-c` | string | — | Clear all aliases or a specific one by name |

```bash
prix alias              # List and select from saved aliases interactively
prix alias -s           # Save a new alias (prompts for name and command)
prix alias -c myalias   # Delete a specific alias by name
prix alias -c           # Clear all aliases
```

Config file: `.prix_aliases.json` in project root.

### 2. `analyze`

Analyze project structure and dependencies. No options. Outputs file/directory counts, checks for key files, dependency count, and suggestions.

### 3. `cleanup`

Clean up common build/cache directories (`node_modules`, `dist`, `build`, `.next`, `coverage`, `.cache`, `out`, `.turbo`).

| Option | Alias | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `--dry-run` | `-d` | boolean | `false` | Preview what would be deleted |

### 4. `count [dir]`

Count lines of code. Default dir: `.`

| Option | Alias | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `--ext` | `-e` | string | `js,ts,jsx,tsx,py,java,cpp,c,go,rs` | File extensions to include |
| `--ignore` | `-i` | string | `node_modules,dist,build,.git` | Directories to ignore |

### 5. `gitignore [template]`

Generate `.gitignore` from templates. Available: `node`, `python`, `java`. Interactive if no template provided.

### 6. `history`

Show shell command history.

| Option | Alias | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `--limit` | `-l` | number | `50` | Number of commands to show |
| `--search` | `-s` | string | — | Filter commands containing text |
| `--interactive` | `-i` | boolean | `false` | Select and execute a command |

Platform: Windows reads PowerShell/CMD history; macOS/Linux reads bash/zsh history.

### 7. `license [type]`

Generate LICENSE file. Currently only `MIT`. Prompts for name.

### 8. `list`

List all available commands. No options.

### 9. `readme`

Generate README.md template. Prompts for project name and description.

### 10. `snippet`

Create a code snippet file. Prompts for name and language (JS, TS, Python, Java).

### 11. `todo [dir]`

Find TODO, FIXME, HACK, BUG, XXX comments in code.

| Option | Alias | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `--type` | `-t` | string | `TODO,FIXME,HACK,BUG,XXX` | Comment types to find |

Scans `.js`, `.ts`, `.jsx`, `.tsx`, `.py`, `.java`, `.cpp`, `.c`, `.go`, `.rs`. Ignores `node_modules`, `dist`, `build`, `.git`.
