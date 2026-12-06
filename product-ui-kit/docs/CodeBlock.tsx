"use client";
import { type ReactNode, useState } from "react";
import { Check, Copy } from "@phosphor-icons/react/dist/ssr";
import { cn } from "../kit/lib/cn";

/**
 * Code or a file's contents, with its name, a badge (Sample for a made-up file) and a Copy
 * button. White with a 1 px line, mono 13.5 px; long lines scroll inside the box, never the page.
 */
export function CodeBlock({
  code,
  filename,
  language,
  badge,
  className,
}: {
  code: string;
  filename?: string;
  /** Shown beside the filename: "Markdown", "CSV" */
  language?: string;
  badge?: ReactNode;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };
  return (
    <figure className={cn("my-6 max-w-[680px] overflow-hidden rounded-tile border border-line bg-surface", className)}>
      <figcaption className="flex min-h-12 items-center gap-2 border-b border-line py-1.5 pr-1.5 pl-4">
        {filename && <span className="truncate font-mono text-[13px] text-ink">{filename}</span>}
        {language && <span className="t-note text-ink-soft">{language}</span>}
        {badge}
        <button
          type="button"
          onClick={copy}
          className="ml-auto inline-flex h-9 shrink-0 items-center gap-1.5 rounded-pill px-3 text-[13px] font-medium text-ink-soft transition-colors hover:bg-surface-muted hover:text-ink"
        >
          {copied ? <Check size={15} className="text-success" aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
          <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
        </button>
      </figcaption>
      <pre className="overflow-x-auto bg-surface px-4 py-4 font-mono text-[13.5px] leading-[1.6] text-ink" tabIndex={0}>
        <code>{code}</code>
      </pre>
    </figure>
  );
}
