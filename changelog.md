# 2026-03-29 21:15 — Hero typing effect, bun install tab, realistic terminal showcase

## Changes
- `src/components/home/Hero.tsx` — Replaced broken ASCII art with SVG logo, added typing effect that cycles through 6 Prix commands with blinking cursor
- `src/components/home/Installation.tsx` — Added bun install tab (`bun add -g @spextion/prix`) between npm and npx, updated subtitle text
- `src/components/home/CommandShowcase.tsx` — Rebuilt into realistic interactive terminal with macOS-style title bar, character-by-character typing animation, line-by-line output reveal, 4 rotating command demos (analyze, count, todo, cleanup), auto-starts on scroll into viewport

---

# 2026-03-29 20:00 — Build full Prix Docs website from CLAUDE.md spec

## Changes
- `package.json` — Initialized Next.js 15 project, added all dependencies (MUI, Framer Motion, GSAP, Lucide React, ReactBits)
- `src/app/globals.css` — Dark theme design system with custom Tailwind theme tokens (background, card, elevated, border, accent colors)
- `src/app/layout.tsx` — Root layout with Geist fonts, Navbar, Footer, dark mode
- `src/app/page.tsx` — Home page composing Hero, GitHubStats, Features, CommandShowcase, Installation sections
- `src/app/docs/page.tsx` — Docs index page with sidebar and command card grid
- `src/app/docs/[slug]/page.tsx` — Dynamic command detail pages with arguments, options, examples, notes
- `src/app/support/page.tsx` — Support page with issue links, discussions, FAQ section

## New Files
- `src/types/index.ts` — Shared TypeScript types for commands and GitHub API
- `src/lib/commands.ts` — Central data source for all 11 Prix CLI commands
- `src/lib/github.ts` — Server-side GitHub API fetcher with ISR (revalidate: 3600)
- `src/components/layout/Navbar.tsx` — Sticky navbar with mobile menu, GitHub link
- `src/components/layout/Footer.tsx` — Footer with page links and external links
- `src/components/layout/Sidebar.tsx` — Docs sidebar with command list navigation
- `src/components/home/Hero.tsx` — Hero section with ASCII art, CTA, install command copy
- `src/components/home/Features.tsx` — Animated feature cards grid (8 features)
- `src/components/home/GitHubStats.tsx` — Server component fetching stars, forks, issues, latest release
- `src/components/home/Installation.tsx` — Tabbed install command with copy button
- `src/components/home/CommandShowcase.tsx` — Animated terminal demo of `prix analyze`
- `src/components/docs/CommandCard.tsx` — Command summary card linking to detail page
- `src/components/docs/CodeBlock.tsx` — Code block with copy-to-clipboard
- `src/components/docs/OptionTable.tsx` — Options/flags table component

---

# 2026-03-29 — Improve CLAUDE.md for Claude Code

## Changes
- `CLAUDE.md` — Rewrote to follow Claude Code conventions: added required prefix, added development commands section, removed changelog rule (duplicated from global CLAUDE.md), condensed command reference for scannability, tightened all sections
