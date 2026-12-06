import type { ReactNode } from "react";
import { CaretDown } from "@phosphor-icons/react/dist/ssr";
import { cn } from "../kit/lib/cn";
import { SearchInput } from "../kit/ui/Field";

export type DocsLink = { id: string; label: string; href: string };
export type DocsNavGroup = { label: string; links: readonly DocsLink[] };
export type TocItem = { id: string; label: string };

/*
 * The help centre's frame: a top bar with the logo, "Help centre", search and a way to reach a
 * person; the page list on the left (a "Browse" disclosure on phones); the article in a reading
 * column of about 68 characters; "On this page" on the right from 1200 px. Same tokens as the
 * product's screens, so the docs and the app read as one product.
 */
export function HelpCentre({
  logoSrc,
  homeHref = "/",
  nav,
  current,
  toc = [],
  contact,
  banner,
  children,
}: {
  logoSrc: string;
  homeHref?: string;
  nav: readonly DocsNavGroup[];
  /** The current page's id */
  current: string;
  /** The article's h2s, for "On this page" */
  toc?: readonly TocItem[];
  /** The top bar's right-hand action, e.g. a secondary "Contact us" button */
  contact?: ReactNode;
  /** A DemoModeBar, in a demo */
  banner?: ReactNode;
  children: ReactNode;
}) {
  const links = (
    <nav aria-label="Help centre pages" className="flex flex-col gap-6">
      {nav.map((g) => (
        <div key={g.label} className="flex flex-col gap-1">
          <p className="mb-1.5 px-3 t-eyebrow text-ink-soft">{g.label}</p>
          {g.links.map((l) => {
            const on = l.id === current;
            return (
              <a
                key={l.id}
                href={l.href}
                aria-current={on ? "page" : undefined}
                className={cn(
                  "flex min-h-10 items-center rounded-[14px] px-3 py-2 t-ui transition-colors duration-200",
                  on ? "bg-surface font-medium text-ink inset-ring inset-ring-line" : "text-ink-soft hover:bg-surface-muted hover:text-ink",
                )}
              >
                {l.label}
              </a>
            );
          })}
        </div>
      ))}
    </nav>
  );

  return (
    <div className="min-h-dvh">
      {banner}
      <header className="sticky top-0 z-30 border-b border-line bg-canvas/90 backdrop-blur-[14px]">
        <div className="mx-auto flex h-16 max-w-[1240px] items-center gap-4 px-5 tablet:h-[72px] tablet:px-8 desktop:px-10">
          <a href={homeHref} className="flex shrink-0 items-center gap-3">
            <img src={logoSrc} alt="TalkCaptain" className="h-auto w-[120px]" />
            <span className="hidden h-5 w-px bg-line tablet:block" aria-hidden="true" />
            <span className="hidden t-label text-ink tablet:block">Help centre</span>
          </a>
          <SearchInput label="Search the help centre" placeholder="Search the help centre" className="ml-auto hidden w-[300px] tablet:block" />
          <div className="ml-auto shrink-0 tablet:ml-0">{contact}</div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1240px] gap-8 px-5 pt-6 pb-20 tablet:grid-cols-[220px_minmax(0,1fr)] tablet:gap-10 tablet:px-8 tablet:pt-10 desktop:grid-cols-[232px_minmax(0,1fr)_200px] desktop:gap-12 desktop:px-10">
        <aside className="hidden tablet:block">
          <div className="sticky top-[104px]">{links}</div>
        </aside>

        <details className="group rounded-tile bg-surface inset-ring inset-ring-line tablet:hidden">
          <summary className="flex min-h-12 list-none items-center justify-between px-4 t-label text-ink [&::-webkit-details-marker]:hidden">
            Browse the help centre
            <CaretDown size={16} className="text-ink-soft transition-transform group-open:rotate-180" aria-hidden="true" />
          </summary>
          <div className="border-t border-line px-1 py-4">{links}</div>
        </details>

        <main className="min-w-0">{children}</main>

        {toc.length > 0 && (
          <aside className="hidden desktop:block" aria-label="On this page">
            <div className="sticky top-[104px] flex flex-col gap-1 border-l border-line pl-4">
              <p className="mb-2 t-eyebrow text-ink-soft">On this page</p>
              {toc.map((t) => (
                <a key={t.id} href={`#${t.id}`} className="py-1 t-note text-ink-soft transition-colors hover:text-ink">
                  {t.label}
                </a>
              ))}
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}

/** The article's top: where it sits, the title, one line and when it was updated. */
export function ArticleHeader({
  crumbs,
  title,
  lede,
  updated,
  badge,
}: {
  crumbs: readonly string[];
  title: string;
  lede?: ReactNode;
  updated?: string;
  badge?: ReactNode;
}) {
  return (
    <header className="mb-8 flex max-w-[680px] flex-col gap-4 border-b border-line pb-8">
      <p className="t-note text-ink-soft">
        {crumbs.map((c, i) => (
          <span key={c}>
            {i > 0 && <span className="mx-1.5 text-ink-faint" aria-hidden="true">/</span>}
            {c}
          </span>
        ))}
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-[30px] leading-[1.12] font-medium tracking-[-0.025em] text-balance text-ink tablet:text-[36px] tablet:tracking-[-0.03em]">{title}</h1>
        {badge}
      </div>
      {lede && <p className="t-body text-ink-soft">{lede}</p>}
      {updated && <p className="t-note text-ink-soft">Updated {updated}</p>}
    </header>
  );
}

/**
 * Long-form type for an article: h2 (22 px, with an id for "On this page"), h3, paragraphs,
 * lists, tables and inline code. Write the article in JSX inside it, or render Markdown into it.
 */
export function Prose({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "max-w-[680px] t-body text-ink-soft",
        "[&_h2]:mt-12 [&_h2]:mb-3 [&_h2]:scroll-mt-28 [&_h2]:text-[21px] [&_h2]:leading-[1.25] [&_h2]:font-medium [&_h2]:tracking-[-0.015em] [&_h2]:text-ink tablet:[&_h2]:text-[22px]",
        "[&_h3]:mt-8 [&_h3]:mb-2 [&_h3]:t-card [&_h3]:text-ink",
        "[&_p]:my-4 [&_strong]:font-medium [&_strong]:text-ink",
        "[&_ul]:my-4 [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-2 [&_ul]:pl-5 [&_ul_li]:list-disc [&_ul_li]:marker:text-ink-faint",
        "[&_a]:font-medium [&_a]:text-ink [&_a]:underline [&_a]:decoration-line-strong [&_a]:underline-offset-4 [&_a:hover]:decoration-ink",
        "[&_:not(pre)>code]:rounded-md [&_:not(pre)>code]:bg-surface-muted [&_:not(pre)>code]:px-1.5 [&_:not(pre)>code]:py-0.5 [&_:not(pre)>code]:font-mono [&_:not(pre)>code]:text-[14px] [&_:not(pre)>code]:text-ink",
        "[&>*:first-child]:mt-0",
        className,
      )}
    >
      {children}
    </div>
  );
}
