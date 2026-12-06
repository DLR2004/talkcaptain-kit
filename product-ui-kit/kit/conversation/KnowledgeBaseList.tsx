import type { ReactNode } from "react";
import { FileCode, FileCsv, FileDoc, FileHtml, FileMd, FilePdf, FileTxt } from "@phosphor-icons/react/dist/ssr";
import { formatBytes } from "../lib/format";
import { Table, type Column } from "../ui/Table";

/*
 * The documents an agent answers from. Only the types the product takes (facts.md): "PDF, Word
 * (DOCX), plain text, Markdown, CSV, HTML and JSON files, up to 5 MB each". There's no upload
 * button: "You can't upload documents yourself yet. We load them for you." The list shows what
 * was loaded and when; the action is for sending a new version to the TalkCaptain team.
 */
export type KnowledgeDocType = "PDF" | "DOCX" | "TXT" | "MD" | "CSV" | "HTML" | "JSON";
export type KnowledgeDoc = { name: string; type: KnowledgeDocType; bytes: number; loaded: string; note?: string };

export const KNOWLEDGE_TYPES: Record<KnowledgeDocType, { label: string; icon: ReactNode }> = {
  PDF: { label: "PDF", icon: <FilePdf size={20} /> },
  DOCX: { label: "Word (DOCX)", icon: <FileDoc size={20} /> },
  TXT: { label: "Plain text", icon: <FileTxt size={20} /> },
  MD: { label: "Markdown", icon: <FileMd size={20} /> },
  CSV: { label: "CSV", icon: <FileCsv size={20} /> },
  HTML: { label: "HTML", icon: <FileHtml size={20} /> },
  JSON: { label: "JSON", icon: <FileCode size={20} /> },
};

/** The most a document may weigh: 5 MB. */
export const KNOWLEDGE_MAX_BYTES = 5 * 1024 * 1024;

export function KnowledgeBaseList({
  documents,
  bare = false,
  caption = "Knowledge base documents",
}: {
  documents: readonly KnowledgeDoc[];
  bare?: boolean;
  caption?: string;
}) {
  const columns: Column<KnowledgeDoc>[] = [
    {
      key: "name",
      header: "Document",
      phone: "primary",
      cell: (d) => (
        <span className="flex min-w-0 items-center gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-surface-muted text-ink" aria-hidden="true">
            {KNOWLEDGE_TYPES[d.type].icon}
          </span>
          <span className="min-w-0">
            <span className="block truncate t-label text-ink">{d.name}</span>
            <span className="block t-note text-ink-soft tablet:hidden">{KNOWLEDGE_TYPES[d.type].label}</span>
            {d.note && <span className="block t-note text-ink-soft">{d.note}</span>}
          </span>
        </span>
      ),
    },
    { key: "type", header: "Type", phone: "hidden", cell: (d) => KNOWLEDGE_TYPES[d.type].label },
    {
      key: "size",
      header: "Size",
      align: "right",
      phone: "aside",
      cell: (d) => (d.bytes > KNOWLEDGE_MAX_BYTES ? <span className="text-danger">{formatBytes(d.bytes)}, over 5 MB</span> : formatBytes(d.bytes)),
    },
    { key: "loaded", header: "Loaded by TalkCaptain", align: "right", phone: "aside", cell: (d) => d.loaded },
  ];
  return <Table rows={documents} columns={columns} rowKey={(d) => d.name} caption={caption} bare={bare} />;
}
