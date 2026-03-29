import { ExternalLink, MessageCircle, BookOpen, Bug } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Support — Prix CLI",
  description: "Get help with Prix CLI",
};

const faqs = [
  {
    question: "How do I install Prix CLI?",
    answer: "Run npm install -g @spextion/prix to install globally, or use npx @spextion/prix to run without installing.",
  },
  {
    question: "What platforms does Prix support?",
    answer: "Prix works on Windows, macOS, and Linux. Some features like the history command adapt to the platform automatically.",
  },
  {
    question: "Where are command aliases stored?",
    answer: "Aliases are saved in a .prix_aliases.json file in your project root.",
  },
  {
    question: "Can I customize which file extensions are counted?",
    answer: "Yes, use the --ext flag with the count command to specify extensions, e.g. prix count . -e js,ts,py",
  },
  {
    question: "How do I report a bug?",
    answer: "Open an issue on the GitHub repository at github.com/thespextion/Prix/issues with a description of the bug and steps to reproduce it.",
  },
];

const links = [
  {
    icon: Bug,
    title: "Report an Issue",
    description: "Found a bug? Let us know on GitHub Issues.",
    href: "https://github.com/thespextion/Prix/issues",
  },
  {
    icon: MessageCircle,
    title: "Discussions",
    description: "Ask questions and share ideas with the community.",
    href: "https://github.com/thespextion/Prix/discussions",
  },
  {
    icon: BookOpen,
    title: "Contributing",
    description: "Want to contribute? Check out the contributing guide.",
    href: "https://github.com/thespextion/Prix",
  },
];

export default function SupportPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <h1 className="text-3xl font-bold text-text-primary">Support</h1>
      <p className="mt-2 text-text-muted">
        Get help, report issues, or contribute to Prix CLI.
      </p>

      {/* Links */}
      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        {links.map((link) => (
          <a
            key={link.title}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col rounded-xl border border-border bg-card p-6 transition-colors hover:border-accent/30"
          >
            <link.icon className="h-8 w-8 text-accent" />
            <h2 className="mt-4 font-semibold text-text-primary">
              {link.title}
            </h2>
            <p className="mt-1 text-sm text-text-muted">{link.description}</p>
            <span className="mt-4 flex items-center gap-1 text-xs font-medium text-accent opacity-0 transition-opacity group-hover:opacity-100">
              Open <ExternalLink className="h-3 w-3" />
            </span>
          </a>
        ))}
      </div>

      {/* FAQ */}
      <section className="mt-16">
        <h2 className="text-2xl font-bold text-text-primary">
          Frequently Asked Questions
        </h2>
        <div className="mt-6 space-y-4">
          {faqs.map((faq) => (
            <div
              key={faq.question}
              className="rounded-xl border border-border bg-card p-6"
            >
              <h3 className="font-semibold text-text-primary">{faq.question}</h3>
              <p className="mt-2 text-sm text-text-muted">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
