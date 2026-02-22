"use client";

import { useState, useMemo } from "react";
import { GLOSSARY } from "@/lib/glossary";

interface GlossaryPanelProps {
  visible: boolean;
  onClose: () => void;
}

export default function GlossaryPanel({ visible, onClose }: GlossaryPanelProps) {
  const [filter, setFilter] = useState("");

  const entries = useMemo(() => {
    const f = filter.toLowerCase();
    return Object.entries(GLOSSARY)
      .filter(([term, def]) => !f || term.toLowerCase().includes(f) || def.toLowerCase().includes(f))
      .sort(([a], [b]) => a.localeCompare(b));
  }, [filter]);

  if (!visible) return null;

  return (
    <>
      {/* Mobile backdrop */}
      <div
        className="fixed inset-0 z-40 bg-black/50 md:hidden"
        onClick={onClose}
      />
      <aside className="flex max-h-[calc(100vh-90px)] flex-col border-l border-[var(--border-brass)] bg-[var(--bg-secondary)] max-md:fixed max-md:inset-y-0 max-md:right-0 max-md:z-50 max-md:w-[280px] max-md:max-h-full max-md:border-l max-md:shadow-[-4px_0_24px_rgba(0,0,0,0.5)]">
        <div className="sticky top-0 z-10 border-b border-[var(--border)] bg-[var(--bg-secondary)] p-4">
          <div className="mb-2.5 flex items-center gap-2">
            <span className="text-[0.85rem] text-[var(--accent-sienna)]">❧</span>
            <span className="font-[family-name:var(--font-serif)] text-[0.9rem] italic text-[var(--accent-gold)]">
              Glossary
            </span>
            <span className="ml-auto text-[0.6rem] text-[var(--text-muted)]">{entries.length} terms</span>
            <button
              onClick={onClose}
              className="ml-1 text-[var(--text-muted)] transition-colors hover:text-[var(--accent-gold)] md:hidden"
            >
              ✕
            </button>
          </div>
          <input
            type="text"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Search terms…"
            className="w-full rounded-sm border border-[var(--border)] bg-[var(--bg-primary)] px-2.5 py-1.5 font-[family-name:var(--font-mono)] text-[0.75rem] text-[var(--text-primary)] shadow-[inset_0_1px_3px_rgba(0,0,0,0.2)] outline-none transition-colors placeholder:text-[var(--text-muted)] focus:border-[var(--border-brass)] focus:shadow-[inset_0_1px_3px_rgba(0,0,0,0.2),0_0_8px_rgba(196,149,106,0.08)]"
          />
        </div>
        <div className="flex-1 overflow-y-auto p-2">
          {entries.length === 0 ? (
            <div className="px-3 py-4 text-center font-[family-name:var(--font-serif)] text-[0.8rem] italic text-[var(--text-muted)]">
              No matching terms
            </div>
          ) : (
            entries.map(([term, def]) => (
              <div key={term} className="rounded-sm px-3 py-1.5 transition-colors hover:bg-[var(--bg-hover)]">
                <div className="font-[family-name:var(--font-serif)] text-[0.8rem] italic text-[var(--accent-gold)]">
                  {term}
                </div>
                <div className="text-[0.68rem] leading-relaxed text-[var(--text-secondary)]">{def}</div>
              </div>
            ))
          )}
        </div>
      </aside>
    </>
  );
}
