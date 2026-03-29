"use client";

import { motion } from "framer-motion";
import { ArrowRight, Copy, Check } from "lucide-react";
import Link from "next/link";
import { useState, useEffect, useCallback } from "react";

const typingCommands = [
  "prix analyze",
  "prix count src",
  "prix cleanup",
  "prix alias -s",
  "prix todo",
  "prix history -i",
];

function useTypingEffect(strings: string[], typingSpeed = 80, deletingSpeed = 40, pauseMs = 1800) {
  const [displayed, setDisplayed] = useState("");
  const [index, setIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const tick = useCallback(() => {
    const current = strings[index];
    if (!isDeleting) {
      if (displayed.length < current.length) {
        return { text: current.slice(0, displayed.length + 1), delay: typingSpeed };
      }
      return { text: displayed, delay: pauseMs, startDeleting: true };
    }
    if (displayed.length > 0) {
      return { text: current.slice(0, displayed.length - 1), delay: deletingSpeed };
    }
    return { text: "", delay: typingSpeed, nextIndex: true };
  }, [displayed, index, isDeleting, strings, typingSpeed, deletingSpeed, pauseMs]);

  useEffect(() => {
    const { text, delay, startDeleting, nextIndex } = tick();
    const timer = setTimeout(() => {
      setDisplayed(text);
      if (startDeleting) setIsDeleting(true);
      if (nextIndex) {
        setIsDeleting(false);
        setIndex((i) => (i + 1) % strings.length);
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [tick, strings.length]);

  return displayed;
}

export function Hero() {
  const [copied, setCopied] = useState(false);
  const typed = useTypingEffect(typingCommands);
  const installCmd = "npm install -g @spextion/prix";

  const handleCopy = async () => {
    await navigator.clipboard.writeText(installCmd);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      {/* Background gradient */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-accent/5 via-transparent to-transparent" />

      <div className="relative mx-auto max-w-6xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <svg
            viewBox="0 0 360 100"
            className="mx-auto mb-8 h-16 w-auto sm:h-20 md:h-28"
            aria-label="Prix"
          >
            <text
              x="50%"
              y="50%"
              dominantBaseline="central"
              textAnchor="middle"
              className="fill-accent"
              fontFamily="monospace"
              fontSize="80"
              fontWeight="bold"
            >
              Prix
            </text>
          </svg>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
          className="text-4xl font-bold tracking-tight text-text-primary md:text-6xl"
        >
          A Powerful{" "}
          <span className="bg-gradient-to-r from-accent to-accent-purple bg-clip-text text-transparent">
            CLI Toolkit
          </span>{" "}
          for Developers
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
          className="mx-auto mt-6 max-w-2xl text-lg text-text-muted"
        >
          Analyze projects, count lines of code, manage aliases, generate files,
          and streamline your workflow — all from the terminal.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mx-auto mt-6 flex items-center justify-center gap-2 rounded-lg border border-border bg-card px-5 py-3 font-mono text-sm w-fit"
        >
          <span className="text-accent">$</span>
          <span className="text-text-primary">{typed}</span>
          <span className="inline-block h-5 w-0.5 animate-pulse bg-accent" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4, ease: "easeOut" as const }}
          className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
        >
          <Link
            href="/docs"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
          >
            Get Started
            <ArrowRight className="h-4 w-4" />
          </Link>

          <button
            onClick={handleCopy}
            className="inline-flex items-center gap-3 rounded-lg border border-border bg-card px-5 py-3 font-mono text-sm text-text-muted transition-colors hover:border-accent/50 hover:text-text-primary"
          >
            <span>$ {installCmd}</span>
            {copied ? (
              <Check className="h-4 w-4 text-green-400" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
          </button>
        </motion.div>
      </div>
    </section>
  );
}
