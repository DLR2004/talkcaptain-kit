"use client";
import { type ReactNode, useEffect, useState } from "react";
import { List, X } from "@phosphor-icons/react/dist/ssr";
import { cn } from "../lib/cn";
import { Tooltip } from "./Tooltip";

export type NavItem = { id: string; label: string; icon: ReactNode; href?: string; count?: number };
export type NavGroup = { label?: string; items: readonly NavItem[] };

/*
 * The app frame. A sidebar on canvas with the full logo from 1200 px; from 810 px a rail with the
 * mark and icon-only items (each with a tooltip); on phones a top bar with the logo and a menu
 * that opens the same navigation in a drawer. The page scrolls; the sidebar stays put.
 *
 * Logos: the brand's own files, never retyped. Copy talkcaptain-logo-color.svg and
 * talkcaptain-mark-color.svg from design-system/logo into the app's public folder and pass their
 * URLs. The full logo is never shown under 120 px wide, the mark never under 48 px.
 */
export function AppShell({
  logoSrc,
  markSrc,
  homeHref = "/",
  nav,
  current,
  onNavigate,
  sidebarFooter,
  banner,
  topBar,
  children,
}: {
  logoSrc: string;
  markSrc: string;
  homeHref?: string;
  nav: readonly NavGroup[];
  current: string;
  onNavigate?: (id: string) => void;
  /** The bottom of the sidebar: the workspace, usually with a Sample badge */
  sidebarFooter?: ReactNode;
  /** Above everything in the content column: the DemoModeBar in a demo */
  banner?: ReactNode;
  /** The top bar's contents from 810 px: <TopBar left={…} right={…} /> */
  topBar?: ReactNode;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    onNavigate?.(id);
  };

  return (
    <div className="flex min-h-dvh">
      {/* Rail (tablet) and sidebar (desktop) */}
      <aside className="sticky top-0 hidden h-dvh w-[76px] shrink-0 flex-col border-r border-line px-3 py-5 tablet:flex desktop:w-[256px] desktop:px-4">
        <a href={homeHref} className="mb-6 flex h-12 items-center justify-center rounded-xl desktop:justify-start desktop:px-3">
          <img src={markSrc} alt="TalkCaptain" className="h-12 w-auto desktop:hidden" />
          <img src={logoSrc} alt="TalkCaptain" className="hidden h-auto w-[136px] desktop:block" />
        </a>
        <Nav nav={nav} current={current} onNavigate={go} rail />
        {sidebarFooter && <div className="mt-auto hidden pt-4 desktop:block">{sidebarFooter}</div>}
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {banner}
        {/* Phone top bar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-line bg-canvas/90 px-5 backdrop-blur-[14px] tablet:hidden">
          <a href={homeHref} className="flex items-center">
            <img src={logoSrc} alt="TalkCaptain" className="h-auto w-[120px]" />
          </a>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open the menu"
            aria-expanded={open}
            className="-mr-2 flex size-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-surface-muted"
          >
            <List size={22} aria-hidden="true" />
          </button>
        </header>
        {topBar && <div className="hidden tablet:block">{topBar}</div>}
        <main className="flex-1 px-5 pt-6 pb-16 tablet:px-8 tablet:pt-2 desktop:px-10">{children}</main>
      </div>

      {/* Phone drawer */}
      {open && (
        <div className="fixed inset-0 z-50 tablet:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <button
            type="button"
            aria-label="Close the menu"
            onClick={() => setOpen(false)}
            className="absolute inset-0 animate-fade bg-ink/30"
          />
          <div className="relative flex h-full w-[min(320px,86vw)] animate-drawer flex-col bg-canvas px-4 py-4 shadow-menu">
            <div className="mb-4 flex items-center justify-between pl-3">
              <img src={logoSrc} alt="TalkCaptain" className="h-auto w-[120px]" />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close the menu"
                className="flex size-11 items-center justify-center rounded-full text-ink hover:bg-surface-muted"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>
            <Nav nav={nav} current={current} onNavigate={go} />
            {sidebarFooter && <div className="mt-auto pt-4">{sidebarFooter}</div>}
          </div>
        </div>
      )}
    </div>
  );
}

function Nav({
  nav,
  current,
  onNavigate,
  rail = false,
}: {
  nav: readonly NavGroup[];
  current: string;
  onNavigate: (id: string) => void;
  rail?: boolean;
}) {
  return (
    <nav aria-label="Main" className="flex flex-col gap-5 overflow-y-auto">
      {nav.map((group, gi) => (
        <div key={group.label ?? gi} className="flex flex-col gap-1">
          {group.label && (
            <p className={cn("mb-1 px-3 t-eyebrow text-ink-soft", rail && "sr-only desktop:not-sr-only")}>{group.label}</p>
          )}
          {group.items.map((item) => {
            const on = item.id === current;
            const cls = cn(
              "flex h-11 items-center gap-3 rounded-pill px-3 t-label transition-[background-color,color] duration-200 ease-spring",
              rail && "justify-center px-0 desktop:justify-start desktop:px-3",
              on ? "bg-surface text-ink inset-ring inset-ring-line" : "text-ink-soft hover:bg-surface-muted hover:text-ink",
            );
            const body = (
              <>
                <span className="flex size-5 shrink-0 items-center justify-center" aria-hidden="true">
                  {item.icon}
                </span>
                <span className={cn("flex-1 truncate", rail && "sr-only desktop:not-sr-only")}>{item.label}</span>
                {item.count !== undefined && (
                  <span className={cn("rounded-pill bg-surface-muted px-2 py-0.5 text-[12px] text-ink-soft tabular-nums", rail && "hidden desktop:inline")}>
                    {item.count}
                  </span>
                )}
              </>
            );
            const link = item.href ? (
              <a href={item.href} aria-current={on ? "page" : undefined} className={cls} onClick={() => onNavigate(item.id)}>
                {body}
              </a>
            ) : (
              <button type="button" aria-current={on ? "page" : undefined} className={cn(cls, "w-full")} onClick={() => onNavigate(item.id)}>
                {body}
              </button>
            );
            return rail ? (
              <span key={item.id} className="contents">
                <Tooltip label={item.label} side="right" className="w-full desktop:hidden">
                  {link}
                </Tooltip>
                <span className="hidden desktop:contents">{link}</span>
              </span>
            ) : (
              <span key={item.id} className="contents">
                {link}
              </span>
            );
          })}
        </div>
      ))}
    </nav>
  );
}

/**
 * The bar above the page from 810 px: where you are on the left, account and help on the right.
 * Keep it quiet: the page's one coral action lives in the PageHeader, not here.
 */
export function TopBar({ left, right }: { left?: ReactNode; right?: ReactNode }) {
  return (
    <div className="flex h-16 items-center justify-between gap-4 px-8 desktop:px-10">
      <div className="flex min-w-0 items-center gap-2 t-label text-ink-soft">{left}</div>
      <div className="flex shrink-0 items-center gap-2">{right}</div>
    </div>
  );
}
