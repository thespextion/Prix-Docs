"use client";

import { motion } from "framer-motion";
import { useEffect, useState, useCallback, useRef } from "react";

interface TermLine {
  text: string;
  color?: string;
  isCommand?: boolean;
}

interface TermSequence {
  command: string;
  output: TermLine[];
}

const sequences: TermSequence[] = [
  {
    command: "prix analyze",
    output: [
      { text: "" },
      { text: "  Project Analysis", color: "text-accent" },
      { text: "  ─────────────────────────────", color: "text-zinc-700" },
      { text: "  Files:          142", color: "text-text-muted" },
      { text: "  Directories:     23", color: "text-text-muted" },
      { text: "  Dependencies:    18", color: "text-text-muted" },
      { text: "" },
      { text: "  ✓ package.json found", color: "text-green-400" },
      { text: "  ✓ .git initialized", color: "text-green-400" },
      { text: "  ✓ README.md found", color: "text-green-400" },
      { text: "  ⚠ No LICENSE file", color: "text-yellow-400" },
      { text: '    Run "prix license" to generate one', color: "text-text-subtle" },
    ],
  },
  {
    command: "prix count src -e ts,tsx",
    output: [
      { text: "" },
      { text: "  Lines of Code", color: "text-accent" },
      { text: "  ─────────────────────────────", color: "text-zinc-700" },
      { text: "  .ts     4,218 lines   38 files   ████████████░░░░  62%", color: "text-sky-400" },
      { text: "  .tsx    2,563 lines   22 files   ████████░░░░░░░░  38%", color: "text-violet-400" },
      { text: "  ─────────────────────────────", color: "text-zinc-700" },
      { text: "  Total   6,781 lines   60 files", color: "text-text-primary" },
    ],
  },
  {
    command: "prix todo",
    output: [
      { text: "" },
      { text: "  Found 5 comments in 3 files", color: "text-accent" },
      { text: "  ─────────────────────────────", color: "text-zinc-700" },
      { text: "  src/api/auth.ts", color: "text-text-primary" },
      { text: "    L24  TODO   Add rate limiting to login endpoint", color: "text-sky-400" },
      { text: "    L51  FIXME  Token refresh race condition", color: "text-red-400" },
      { text: "  src/utils/cache.ts", color: "text-text-primary" },
      { text: "    L8   HACK   Force clear on deploy, fix later", color: "text-yellow-400" },
      { text: "    L33  TODO   Add TTL support for cache entries", color: "text-sky-400" },
      { text: "  src/db/migrate.ts", color: "text-text-primary" },
      { text: "    L12  BUG    Fails silently on duplicate index", color: "text-red-400" },
    ],
  },
  {
    command: "prix cleanup -d",
    output: [
      { text: "" },
      { text: "  Cleanup Preview (dry run)", color: "text-accent" },
      { text: "  ─────────────────────────────", color: "text-zinc-700" },
      { text: "  ✗ node_modules/    187.4 MB", color: "text-red-400" },
      { text: "  ✗ .next/            23.1 MB", color: "text-red-400" },
      { text: "  ✗ dist/              4.7 MB", color: "text-red-400" },
      { text: "  ✗ coverage/          1.2 MB", color: "text-red-400" },
      { text: "" },
      { text: "  Total: 216.4 MB would be freed", color: "text-yellow-400" },
    ],
  },
];

const TYPING_SPEED = 60;
const LINE_DELAY = 80;
const PAUSE_AFTER_OUTPUT = 2500;
const PAUSE_BEFORE_CLEAR = 500;

export function CommandShowcase() {
  const [lines, setLines] = useState<TermLine[]>([]);
  const [typingText, setTypingText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showCursor, setShowCursor] = useState(true);
  const [seqIndex, setSeqIndex] = useState(0);
  const [started, setStarted] = useState(false);
  const termBodyRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = useCallback(() => {
    if (termBodyRef.current) {
      termBodyRef.current.scrollTop = termBodyRef.current.scrollHeight;
    }
  }, []);

  const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

  const typeCommand = useCallback(async (cmd: string) => {
    setIsTyping(true);
    for (let i = 0; i <= cmd.length; i++) {
      setTypingText(cmd.slice(0, i));
      await sleep(TYPING_SPEED);
    }
    setIsTyping(false);
  }, []);

  const runSequence = useCallback(async (seq: TermSequence) => {
    // Type the command
    await typeCommand(seq.command);
    await sleep(200);

    // Commit command line to output
    setLines((prev) => [...prev, { text: `$ ${seq.command}`, isCommand: true, color: "text-green-400" }]);
    setTypingText("");

    // Print output lines one by one
    for (const line of seq.output) {
      await sleep(LINE_DELAY);
      setLines((prev) => [...prev, line]);
      scrollToBottom();
    }

    await sleep(PAUSE_AFTER_OUTPUT);
  }, [typeCommand, scrollToBottom]);

  const runLoop = useCallback(async () => {
    let idx = 0;
    while (true) {
      await runSequence(sequences[idx]);
      await sleep(PAUSE_BEFORE_CLEAR);
      setLines([]);
      setTypingText("");
      idx = (idx + 1) % sequences.length;
      setSeqIndex(idx);
      await sleep(400);
    }
  }, [runSequence]);

  useEffect(() => {
    if (!started) return;
    let cancelled = false;

    (async () => {
      let idx = 0;
      while (!cancelled) {
        await runSequence(sequences[idx]);
        if (cancelled) break;
        await sleep(PAUSE_BEFORE_CLEAR);
        if (cancelled) break;
        setLines([]);
        setTypingText("");
        idx = (idx + 1) % sequences.length;
        setSeqIndex(idx);
        await sleep(400);
      }
    })();

    return () => { cancelled = true; };
  }, [started, runSequence]);

  // Blinking cursor
  useEffect(() => {
    const interval = setInterval(() => setShowCursor((c) => !c), 530);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20">
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-text-primary">
            See It in Action
          </h2>
          <p className="mt-3 text-text-muted">
            Clean, informative output right in your terminal
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          onViewportEnter={() => setStarted(true)}
          className="mt-10 overflow-hidden rounded-2xl border border-border bg-[#0c0c0f] shadow-2xl shadow-black/50"
        >
          {/* Title bar */}
          <div className="flex items-center justify-between border-b border-zinc-800 bg-[#1a1a1f] px-4 py-2.5">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-[#ff5f57] transition-opacity hover:opacity-80" />
              <div className="h-3 w-3 rounded-full bg-[#febc2e] transition-opacity hover:opacity-80" />
              <div className="h-3 w-3 rounded-full bg-[#28c840] transition-opacity hover:opacity-80" />
            </div>
            <span className="text-xs text-zinc-500 font-medium">
              prix — ~/my-project
            </span>
            <div className="w-[52px]" />
          </div>

          {/* Terminal body */}
          <div
            ref={termBodyRef}
            className="h-[340px] overflow-y-auto p-5 font-mono text-[13px] leading-6 scrollbar-thin"
          >
            {/* Previous output lines */}
            {lines.map((line, i) => (
              <div key={`${seqIndex}-${i}`} className={`${line.color ?? "text-text-muted"} whitespace-pre`}>
                {line.text || "\u00A0"}
              </div>
            ))}

            {/* Active prompt line */}
            <div className="flex">
              <span className="text-green-400">$ </span>
              <span className="text-text-primary">{typingText}</span>
              <span
                className={`ml-0.5 inline-block h-[18px] w-[8px] translate-y-[2px] ${
                  showCursor ? "bg-accent" : "bg-transparent"
                }`}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
