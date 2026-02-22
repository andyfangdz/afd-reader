"use client";

import { useState, useRef, useEffect } from "react";

interface TermHighlightProps {
  term: string;
  definition: string;
}

export default function TermHighlight({ term, definition }: TermHighlightProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!open) return;
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("click", handleClickOutside, true);
    return () => document.removeEventListener("click", handleClickOutside, true);
  }, [open]);

  return (
    <span
      ref={ref}
      className="relative cursor-help border-b border-dotted border-[var(--accent-sienna)] text-[var(--accent-gold)] transition-colors hover:text-[var(--accent-cream)]"
      onClick={(e) => {
        e.stopPropagation();
        setOpen(!open);
      }}
    >
      {term}
      <span
        className={`pointer-events-none absolute bottom-full left-1/2 z-50 mb-2 min-w-[200px] max-w-[300px] -translate-x-1/2 rounded border border-[var(--border-brass)] bg-[var(--bg-tertiary)] px-3 py-2.5 text-[0.75rem] font-normal leading-relaxed text-[var(--text-primary)] shadow-[0_4px_24px_rgba(0,0,0,0.5),0_0_12px_rgba(196,149,106,0.08)] transition-opacity ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 group-hover/term:opacity-100"
        }`}
      >
        <span className="mb-1 block font-[family-name:var(--font-serif)] text-[0.8rem] italic text-[var(--accent-gold)]">
          {term}
        </span>
        {definition}
        <span className="absolute left-1/2 top-full -translate-x-1/2 border-[6px] border-transparent border-t-[var(--border-brass)]" />
      </span>
    </span>
  );
}
