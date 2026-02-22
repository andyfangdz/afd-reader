"use client";

import { useState, useEffect, useCallback, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Header from "@/components/Header";
import StatusBar from "@/components/StatusBar";
import AFDSectionComponent from "@/components/AFDSection";
import GlossaryPanel from "@/components/GlossaryPanel";
import { fetchAFD, parseAFDSections, extractForecaster } from "@/lib/afd";
import type { AFDSection } from "@/lib/afd";

function AFDReader() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialWFO = searchParams.get("wfo")?.toUpperCase() || "OKX";
  const [wfo, setWfo] = useState(initialWFO);
  const [sections, setSections] = useState<AFDSection[]>([]);
  const [status, setStatus] = useState<"loading" | "live" | "stale" | "error">("loading");
  const [issuedTime, setIssuedTime] = useState<string | null>(null);
  const [station, setStation] = useState("");
  const [forecaster, setForecaster] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [glossaryVisible, setGlossaryVisible] = useState(true);

  const loadAFD = useCallback(async (office: string) => {
    setStatus("loading");
    setError(null);
    setSections([]);
    try {
      const product = await fetchAFD(office);
      const parsed = parseAFDSections(product.text);
      setSections(parsed);
      setIssuedTime(product.issuanceTime);
      setStation(product.issuingOffice);
      setForecaster(extractForecaster(product.text));

      if (product.issuanceTime) {
        const ageHrs = (Date.now() - new Date(product.issuanceTime).getTime()) / 3600000;
        setStatus(ageHrs > 6 ? "stale" : "live");
      } else {
        setStatus("live");
      }
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Unknown error");
    }
  }, []);

  useEffect(() => {
    loadAFD(wfo);
  }, [wfo, loadAFD]);

  const handleWFOChange = (newWfo: string) => {
    setWfo(newWfo);
    router.replace(`?wfo=${newWfo}`, { scroll: false });
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header
        wfo={wfo}
        onWFOChange={handleWFOChange}
        onRefresh={() => loadAFD(wfo)}
        glossaryVisible={glossaryVisible}
        onToggleGlossary={() => setGlossaryVisible(!glossaryVisible)}
      />
      <StatusBar status={status} issuedTime={issuedTime} station={station} forecaster={forecaster} />

      <main className={`grid flex-1 ${glossaryVisible ? "md:grid-cols-[1fr_280px]" : ""}`}>
        <div className="max-h-[calc(100vh-90px)] overflow-y-auto px-8 py-6 max-md:max-h-none max-sm:px-4 max-sm:py-4">
          {status === "loading" && (
            <div className="flex flex-col items-center justify-center gap-4 py-20">
              <div className="h-8 w-8 animate-[spin_1.2s_linear_infinite] rounded-full border-2 border-[var(--border)] border-t-[var(--accent-gold)]" />
              <div className="font-[family-name:var(--font-serif)] text-[0.85rem] italic text-[var(--text-muted)]">
                Fetching forecast discussion…
              </div>
            </div>
          )}

          {error && (
            <div className="mx-auto mt-8 max-w-lg rounded border border-[var(--accent-red)]/20 bg-[var(--accent-red)]/5 p-4 text-center text-[0.8rem] text-[var(--accent-red)]">
              Failed to fetch AFD for {wfo}: {error}
            </div>
          )}

          {sections.length > 0 && (
            <div className="mx-auto max-w-[80ch]">
              {sections.map((section, i) => (
                <AFDSectionComponent key={`${wfo}-${section.title}`} title={section.title} body={section.body} index={i} />
              ))}
            </div>
          )}
        </div>

        <GlossaryPanel visible={glossaryVisible} onClose={() => setGlossaryVisible(false)} />
      </main>
    </div>
  );
}

export default function Page() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[var(--bg-primary)]">
          <div className="flex flex-col items-center gap-3">
            <div className="h-8 w-8 animate-[spin_1.2s_linear_infinite] rounded-full border-2 border-[var(--border)] border-t-[var(--accent-gold)]" />
            <span className="font-[family-name:var(--font-serif)] text-sm italic text-[var(--text-muted)]">Loading…</span>
          </div>
        </div>
      }
    >
      <AFDReader />
    </Suspense>
  );
}
