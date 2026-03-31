import Link from "next/link";
import { Terminal } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2 text-lg font-bold text-text-primary">
              <Terminal className="h-5 w-5 text-accent" />
              Prix
            </div>
            <p className="mt-2 text-sm text-text-muted">
              A powerful CLI toolkit for developers.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-text-primary">Pages</h3>
            <ul className="mt-3 space-y-2">
              <li>
                <Link href="/" className="text-sm text-text-muted hover:text-accent transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/docs" className="text-sm text-text-muted hover:text-accent transition-colors">
                  Documentation
                </Link>
              </li>
              <li>
                <Link href="/mcp-builder" className="text-sm text-text-muted hover:text-accent transition-colors">
                  MCP Builder
                </Link>
              </li>
              <li>
                <Link href="/support" className="text-sm text-text-muted hover:text-accent transition-colors">
                  Support
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-text-primary">Links</h3>
            <ul className="mt-3 space-y-2">
              <li>
                <a
                  href="https://github.com/thespextion/Prix"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-text-muted hover:text-accent transition-colors"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href="https://www.npmjs.com/package/@spextion/prix"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-text-muted hover:text-accent transition-colors"
                >
                  npm
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/thespextion/Prix/issues"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-text-muted hover:text-accent transition-colors"
                >
                  Report an Issue
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-8 text-center text-sm text-text-subtle">
          &copy; {new Date().getFullYear()} Prix CLI. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
