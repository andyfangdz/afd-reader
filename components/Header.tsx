"use client";

import { WFO_LIST } from "@/lib/wfo";

interface HeaderProps {
  wfo: string;
  onWFOChange: (wfo: string) => void;
  onRefresh: () => void;
  glossaryVisible: boolean;
  onToggleGlossary: () => void;
}

export default function Header({ wfo, onWFOChange, onRefresh, glossaryVisible, onToggleGlossary }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border-brass)] bg-[var(--bg-secondary)] shadow-[0_2px_20px_rgba(0,0,0,0.4)]">
      <div className="flex items-center justify-between gap-4 px-6 py-3 max-sm:flex-wrap max-sm:px-4 max-sm:py-2">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded border border-[var(--border-brass)] bg-[var(--bg-tertiary)] shadow-[inset_0_1px_0_rgba(196,149,106,0.1)]">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent-gold)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
              <circle cx="12" cy="12" r="4"/>
            </svg>
          </div>
          <div>
            <div className="font-[family-name:var(--font-serif)] text-xl leading-tight text-[var(--accent-cream)]">
              AFD Reader
            </div>
            <div className="text-[0.6rem] uppercase tracking-[0.2em] text-[var(--text-muted)]">
              Area Forecast Discussion
            </div>
          </div>
        </div>

        {/* WFO Selector */}
        <div className="flex items-center gap-2">
          <div className="flex flex-col items-end">
            <span className="text-[0.55rem] uppercase tracking-[0.15em] text-[var(--text-muted)]">Office</span>
          </div>
          <div className="relative">
            <select
              value={wfo}
              onChange={(e) => onWFOChange(e.target.value)}
              className="min-w-[110px] cursor-pointer appearance-none rounded-sm border border-[var(--border-brass)] bg-[var(--bg-primary)] px-3 py-1.5 pr-8 font-[family-name:var(--font-mono)] text-sm font-medium text-[var(--accent-gold)] shadow-[inset_0_1px_3px_rgba(0,0,0,0.3),0_1px_0_rgba(196,149,106,0.05)] outline-none transition-all focus:border-[var(--accent-gold)] focus:shadow-[inset_0_1px_3px_rgba(0,0,0,0.3),0_0_12px_rgba(196,149,106,0.15)]"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='10' fill='%238b7355'%3E%3Cpath d='M2 3l3 4 3-4'/%3E%3C/svg%3E")`,
                backgroundRepeat: "no-repeat",
                backgroundPosition: "right 0.6rem center",
              }}
            >
              {WFO_LIST.map(([code, name]) => (
                <option key={code} value={code} className="bg-[var(--bg-secondary)] text-[var(--text-primary)]">
                  {code} — {name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={onRefresh}
            className="rounded-sm border border-[var(--border)] bg-[var(--bg-tertiary)] px-3 py-1.5 font-[family-name:var(--font-mono)] text-[0.7rem] uppercase tracking-wider text-[var(--text-secondary)] shadow-[0_1px_2px_rgba(0,0,0,0.2)] transition-all hover:border-[var(--border-brass)] hover:text-[var(--accent-gold)] hover:shadow-[0_1px_8px_rgba(196,149,106,0.1)] active:translate-y-px max-sm:hidden"
          >
            ↻ Refresh
          </button>
          <button
            onClick={onToggleGlossary}
            className={`rounded-sm border px-3 py-1.5 font-[family-name:var(--font-mono)] text-[0.7rem] uppercase tracking-wider shadow-[0_1px_2px_rgba(0,0,0,0.2)] transition-all active:translate-y-px ${
              glossaryVisible
                ? "border-[var(--accent-sienna)] bg-[rgba(160,82,45,0.12)] text-[var(--accent-gold)]"
                : "border-[var(--border)] bg-[var(--bg-tertiary)] text-[var(--text-secondary)] hover:border-[var(--border-brass)] hover:text-[var(--accent-gold)]"
            }`}
          >
            ❧ Index
          </button>
        </div>
      </div>
    </header>
  );
}
