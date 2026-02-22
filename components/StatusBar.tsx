"use client";

interface StatusBarProps {
  status: "loading" | "live" | "stale" | "error";
  issuedTime: string | null;
  station: string;
  forecaster: string | null;
}

function formatTime(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZoneName: "short",
    timeZone: "America/New_York",
  });
}

export default function StatusBar({ status, issuedTime, station, forecaster }: StatusBarProps) {
  const dotColor =
    status === "error"
      ? "bg-[var(--accent-red)]"
      : status === "stale"
      ? "bg-[var(--accent-warm)] animate-[pulse_2s_ease-in-out_infinite]"
      : status === "loading"
      ? "bg-[var(--text-muted)] animate-[pulse_1s_ease-in-out_infinite]"
      : "bg-[var(--accent-teal)] animate-[pulse_3s_ease-in-out_infinite]";

  const statusLabel =
    status === "error" ? "ERROR" : status === "loading" ? "FETCHING" : status === "stale" ? "AGED" : "CURRENT";

  return (
    <div className="flex items-center gap-0 overflow-x-auto border-b border-[var(--border)] bg-[var(--bg-primary)] max-sm:gap-0">
      {/* Status gauge */}
      <div className="flex items-center gap-2.5 border-r border-[var(--border)] px-5 py-2">
        <div className={`h-2 w-2 rounded-full ${dotColor}`} />
        <div className="flex flex-col">
          <span className="text-[0.5rem] uppercase tracking-[0.2em] text-[var(--text-muted)]">Status</span>
          <span className="text-[0.75rem] font-medium text-[var(--text-primary)]">{statusLabel}</span>
        </div>
      </div>

      {/* Issued gauge */}
      <div className="border-r border-[var(--border)] px-5 py-2">
        <div className="flex flex-col">
          <span className="text-[0.5rem] uppercase tracking-[0.2em] text-[var(--text-muted)]">Issued</span>
          <span className="text-[0.75rem] font-medium text-[var(--accent-cream)]">
            {issuedTime ? formatTime(issuedTime) : "—"}
          </span>
        </div>
      </div>

      {/* Station gauge */}
      <div className="border-r border-[var(--border)] px-5 py-2">
        <div className="flex flex-col">
          <span className="text-[0.5rem] uppercase tracking-[0.2em] text-[var(--text-muted)]">Station</span>
          <span className="text-[0.75rem] font-medium text-[var(--accent-gold)]">{station || "—"}</span>
        </div>
      </div>

      {/* Forecaster gauge */}
      {forecaster && (
        <div className="px-5 py-2">
          <div className="flex flex-col">
            <span className="text-[0.5rem] uppercase tracking-[0.2em] text-[var(--text-muted)]">Forecaster</span>
            <span className="font-[family-name:var(--font-serif)] text-[0.8rem] italic text-[var(--text-secondary)]">
              {forecaster}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
