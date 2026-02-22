"use client";

import { useState, useMemo } from "react";
import { GLOSSARY } from "@/lib/glossary";

interface GlossaryPanelProps {
  visible: boolean;
}

export default function GlossaryPanel({ visible }: GlossaryPanelProps) {
  const [filter, setFilter] = useState("");

  const entries = useMemo(() => {
    const f = filter.toLowerCase();
    return Object.entries(GLOSSARY)
      .filter(([term, def]) => !f || term.toLowerCase().includes(f) || def.toLowerCase().includes(f))
      .sort(([a], [b]) => a.localeCompare(b));
  }, [filter]);

  if (!visible) return null;

  return (
    <aside className="flex max-h-[calc(100vh-90px)] flex-col border-l border-[var(--border-brass)] bg-[var(--bg-secondary)] max-md:max-h-[40vh] max-md:border-l-0 max-md:border-t max-md:border-t-[var(--border-brass)]">
      <div className="sticky top-0 z-10 border-b border-[var(--border)] bg-[var(--bg-secondary)] p-4">
        <div className="mb-2.5 flex items-center gap-2">
          <span className="text-[0.85rem] text-[var(--accent-sienna)]">❧</span>
          <span className="font-[family-name:var(--font-serif)] text-[0.9rem] italic text-[var(--accent-gold)]">
            Glossary
          </span>
          <span className="ml-auto text-[0.6rem] text-[var(--text-muted)]">{entries.length} terms</span>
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
  );
}
