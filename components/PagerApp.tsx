"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import ThemeToggle from "./ThemeToggle";
import Wordmark from "./Wordmark";
import {
  type Entry,
  MAX_LENGTH,
  PAGE_SIZE,
  exportEntries,
  formatTime,
  loadEntries,
  pad,
  saveEntries,
} from "@/lib/entries";

const ease = [0.16, 1, 0.3, 1] as const;

export default function PagerApp() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [draft, setDraft] = useState("");
  const [page, setPage] = useState(1);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    setEntries(loadEntries());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) saveEntries(entries);
  }, [entries, hydrated]);

  const totalPages = Math.max(1, Math.ceil(entries.length / PAGE_SIZE));
  const pageEntries = useMemo(
    () => entries.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    [entries, page]
  );

  function post() {
    const text = draft.trim();
    if (!text) return;
    setEntries((prev) => [
      { id: Date.now(), text, ts: new Date().toISOString() },
      ...prev,
    ]);
    setDraft("");
    setPage(1);
    inputRef.current?.focus();
  }

  function remove(id: number) {
    setEntries((prev) => {
      const next = prev.filter((e) => e.id !== id);
      const pages = Math.max(1, Math.ceil(next.length / PAGE_SIZE));
      if (page > pages) setPage(pages);
      return next;
    });
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      post();
    }
  }

  const nearLimit = draft.length >= MAX_LENGTH - 50;
  const startIndex = (page - 1) * PAGE_SIZE;

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col gap-8 px-4 py-8">
      {/* top bar */}
      <motion.header
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease }}
        className="flex items-center justify-between"
      >
        <Link href="/" aria-label="Back to home">
          <Wordmark />
        </Link>
        <div className="flex items-center gap-2">
          <button
            onClick={() => exportEntries(entries)}
            disabled={entries.length === 0}
            className="rounded-full border border-line bg-surface px-4 py-2 font-mono text-xs text-ink-dim transition-colors duration-200 hover:border-line-strong hover:text-ink disabled:cursor-default disabled:opacity-35"
            title="Download all entries as JSON"
          >
            export ↓
          </button>
          <ThemeToggle />
        </div>
      </motion.header>

      <main className="flex flex-1 flex-col gap-8">
        {/* composer */}
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease }}
          aria-label="Write a new entry"
        >
          <div className="rounded-panel border border-line bg-surface p-4 transition-all duration-300 focus-within:border-accent focus-within:shadow-[0_0_0_4px_var(--accent-glow)]">
            <textarea
              ref={inputRef}
              value={draft}
              onChange={(e) => setDraft(e.target.value.slice(0, MAX_LENGTH))}
              onKeyDown={onKeyDown}
              placeholder="write something…"
              rows={3}
              spellCheck
              className="min-h-24 w-full resize-none bg-transparent text-ink outline-none placeholder:text-ink-faint"
            />
            <div className="mt-3 flex items-center justify-between border-t border-line pt-3">
              <span
                className={`font-mono text-[11px] ${
                  nearLimit ? "text-danger" : "text-ink-faint"
                }`}
              >
                {draft.length} / {MAX_LENGTH}
              </span>
              <button
                onClick={post}
                disabled={draft.trim().length === 0}
                className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-ink transition-all duration-200 hover:-translate-y-px hover:shadow-[0_4px_18px_var(--accent-glow)] active:translate-y-0 active:scale-95 disabled:cursor-default disabled:opacity-35 disabled:shadow-none disabled:hover:translate-y-0"
              >
                post{" "}
                <kbd className="font-mono text-[11px] opacity-65">⌃↵</kbd>
              </button>
            </div>
          </div>
        </motion.section>

        {/* feed */}
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16, ease }}
          aria-label="Entries"
          className="flex flex-1 flex-col gap-4"
        >
          <div className="flex items-center gap-3">
            <span className="whitespace-nowrap font-mono text-[11px] text-ink-faint">
              {entries.length === 1 ? "1 entry" : `${entries.length} entries`}
            </span>
            <span className="h-px flex-1 bg-line" aria-hidden />
          </div>

          {hydrated && entries.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease }}
              className="rounded-panel border border-dashed border-line px-4 py-14 text-center text-ink-dim"
            >
              <p className="mb-2 font-mono tracking-[0.3em] text-accent">
                · · ·
              </p>
              <p>nothing here yet.</p>
              <p className="text-sm text-ink-faint">
                your first entry starts the record.
              </p>
            </motion.div>
          )}

          <div className="flex flex-col gap-3">
            <AnimatePresence initial={false} mode="popLayout">
              {pageEntries.map((entry, i) => (
                <motion.article
                  key={entry.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.35, delay: i * 0.03, ease }}
                  className="group rounded-card border border-line bg-surface px-5 py-4 transition-colors duration-200 hover:border-line-strong"
                >
                  <div className="mb-1.5 flex items-center gap-3">
                    <span className="font-mono text-[11px] font-medium text-accent">
                      № {pad(entries.length - startIndex - i)}
                    </span>
                    <time
                      dateTime={entry.ts}
                      className="font-mono text-[11px] text-ink-faint"
                    >
                      {formatTime(entry.ts)}
                    </time>
                    <button
                      onClick={() => remove(entry.id)}
                      aria-label="Delete entry"
                      title="Delete"
                      className="ml-auto grid size-6 place-items-center rounded-lg text-sm text-ink-faint opacity-0 transition-all duration-200 hover:bg-surface-2 hover:text-danger focus-visible:opacity-100 group-hover:opacity-100 max-sm:opacity-100"
                    >
                      ✕
                    </button>
                  </div>
                  <p className="whitespace-pre-wrap break-words text-ink">
                    {entry.text}
                  </p>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>

          {/* pager controls */}
          {totalPages > 1 && (
            <nav
              aria-label="Pages"
              className="mt-2 flex items-center justify-center gap-4"
            >
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page <= 1}
                aria-label="Previous page"
                className="grid size-9 place-items-center rounded-full border border-line bg-surface text-ink-dim transition-all duration-200 hover:-translate-y-px hover:border-accent hover:text-accent active:translate-y-0 active:scale-90 disabled:cursor-default disabled:opacity-25 disabled:hover:translate-y-0 disabled:hover:border-line disabled:hover:text-ink-dim"
              >
                ←
              </button>
              <span className="min-w-24 text-center font-mono text-[11px] text-ink-dim">
                page {page} / {totalPages}
              </span>
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page >= totalPages}
                aria-label="Next page"
                className="grid size-9 place-items-center rounded-full border border-line bg-surface text-ink-dim transition-all duration-200 hover:-translate-y-px hover:border-accent hover:text-accent active:translate-y-0 active:scale-90 disabled:cursor-default disabled:opacity-25 disabled:hover:translate-y-0 disabled:hover:border-line disabled:hover:text-ink-dim"
              >
                →
              </button>
            </nav>
          )}
        </motion.section>
      </main>

      <footer className="pt-4 text-center font-mono text-[11px] text-ink-faint">
        stored locally · nothing leaves this device
      </footer>
    </div>
  );
}
