"use client";

import { useState, useMemo } from "react";
import { GLOSSARY } from "@/lib/glossary";
import { reflowText } from "@/lib/afd";

interface AFDSectionProps {
  title: string;
  body: string;
  index: number;
}

function highlightTerms(text: string): React.ReactNode[] {
  const terms = Object.keys(GLOSSARY).sort((a, b) => b.length - a.length);
  const pattern = new RegExp(`\\b(${terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})\\b`, "gi");

  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const term = match[0];
    const termLower = term.toLowerCase();
    const def = GLOSSARY[term] || GLOSSARY[termLower] || Object.entries(GLOSSARY).find(([k]) => k.toLowerCase() === termLower)?.[1];
    if (def) {
      parts.push(
        <span
          key={match.index}
          className="group/term relative cursor-help border-b border-dotted border-[var(--accent-sienna)] text-[var(--accent-gold)] transition-colors hover:text-[var(--accent-cream)]"
        >
          {term}
          <span className="pointer-events-none absolute bottom-full left-1/2 z-50 mb-2 min-w-[200px] max-w-[300px] -translate-x-1/2 rounded border border-[var(--border-brass)] bg-[var(--bg-tertiary)] px-3 py-2.5 text-[0.75rem] font-normal leading-relaxed text-[var(--text-primary)] opacity-0 shadow-[0_4px_24px_rgba(0,0,0,0.5),0_0_12px_rgba(196,149,106,0.08)] transition-opacity group-hover/term:opacity-100">
            <span className="mb-1 block font-[family-name:var(--font-serif)] text-[0.8rem] italic text-[var(--accent-gold)]">{term}</span>
            {def}
            <span className="absolute left-1/2 top-full -translate-x-1/2 border-[6px] border-transparent border-t-[var(--border-brass)]" />
          </span>
        </span>
      );
    } else {
      parts.push(term);
    }
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
}

export default function AFDSection({ title, body, index }: AFDSectionProps) {
  const [collapsed, setCollapsed] = useState(false);
  const highlighted = useMemo(() => highlightTerms(reflowText(body)), [body]);

  return (
    <div
      className="mb-5 overflow-hidden rounded border-l-2 border-[var(--border)] border-l-[var(--accent-sienna)] bg-[var(--bg-secondary)] shadow-[0_2px_8px_rgba(0,0,0,0.2)] transition-all hover:border-l-[var(--accent-gold)] hover:shadow-[0_2px_16px_rgba(0,0,0,0.3),0_0_8px_rgba(196,149,106,0.05)]"
      style={{ animation: `unfurl 0.4s ease forwards`, animationDelay: `${index * 0.06}s`, opacity: 0 }}
    >
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="flex w-full cursor-pointer items-center justify-between border-b border-[var(--border)] bg-[var(--bg-secondary)] px-5 py-3 text-left transition-colors hover:bg-[var(--bg-hover)]"
      >
        <span className="font-[family-name:var(--font-serif)] text-[1rem] text-[var(--accent-cream)]">
          {title.charAt(0) + title.slice(1).toLowerCase()}
        </span>
        <span
          className={`text-[0.75rem] text-[var(--text-muted)] transition-transform duration-200 ${collapsed ? "-rotate-90" : ""}`}
        >
          ▾
        </span>
      </button>
      {!collapsed && (
        <div className="whitespace-pre-wrap break-words bg-[var(--bg-primary)] px-6 py-5 text-[0.82rem] leading-[1.85] text-[var(--text-primary)] max-sm:px-4 max-sm:py-4">
          {highlighted}
        </div>
      )}
    </div>
  );
}
