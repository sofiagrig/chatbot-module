"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { Source } from "@/app/actions";
import { t } from "@/i18n";

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("he-IL", { day: "numeric", month: "numeric", year: "numeric" });

/**
 * A small square beside an answer that shows it is based on the knowledge base. Clicking it
 * opens the list of sources: document, section/page and last update.
 */
export function SourceBox({ sources }: { sources: Source[] }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  const label = t("chat.sourceButton", { count: sources.length });
  return (
    <div ref={ref} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={label}
        title={sources.map((s) => s.title).join("\n")}
        className="relative flex size-8 items-center justify-center rounded-lg border border-line bg-surface text-muted hover:border-brand hover:text-brand aria-expanded:border-brand aria-expanded:text-brand"
      >
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
          <path d="M14 3v5h5M9 13h6M9 17h6" />
        </svg>
        {sources.length > 1 && (
          <span className="absolute -top-1.5 -end-1.5 flex size-4 items-center justify-center rounded-full bg-brand text-[10px] font-bold text-white">
            {sources.length}
          </span>
        )}
      </button>
      {open && (
        <div
          id={panelId}
          role="region"
          aria-label={t("chat.sourcesTitle")}
          className="absolute end-0 top-10 z-10 w-72 max-w-[80vw] rounded-xl border border-line bg-surface p-3 text-sm shadow-lg"
        >
          <p className="mb-2 font-semibold">{t("chat.sourcesTitle")}</p>
          <ul className="flex flex-col gap-2">
            {sources.map((s) => (
              <li key={s.id} className="flex flex-col">
                <span className="font-medium">{s.title}</span>
                {s.where && <span className="text-muted">{s.where}</span>}
                <span className="text-xs text-muted">{t("chat.updated", { date: formatDate(s.updatedAt) })}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
