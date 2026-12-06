"use client";
// The demo workspace's frame, shared by the studio, call record and live test samples.
import type { ReactNode } from "react";
import {
  Books,
  House,
  Lifebuoy,
  ListChecks,
  Phone,
  PhoneOutgoing,
  PlugsConnected,
  Question,
  User,
} from "@phosphor-icons/react/dist/ssr";
import { AppShell, TopBar, type NavGroup } from "@kit/ui/AppShell";
import { SearchInput } from "@kit/ui/Field";
import { Tooltip } from "@kit/ui/Tooltip";
import { Toaster } from "@kit/ui/Toast";
import { DemoModeBar, SampleBadge } from "@kit/demo/Honesty";

export type StudioPage = "home" | "calls" | "campaigns" | "knowledge" | "tests" | "integrations" | "help";

const NAV: NavGroup[] = [
  {
    items: [
      { id: "home", label: "Home", icon: <House size={20} />, href: "/studio" },
      { id: "calls", label: "Calls", icon: <Phone size={20} />, href: "/call" },
      { id: "campaigns", label: "Outbound lists", icon: <PhoneOutgoing size={20} />, href: "/studio?tab=campaigns" },
      { id: "knowledge", label: "Knowledge base", icon: <Books size={20} />, href: "/studio?tab=knowledge" },
      { id: "tests", label: "Test calls", icon: <ListChecks size={20} />, href: "/live" },
    ],
  },
  {
    label: "Workspace",
    items: [
      { id: "integrations", label: "Integrations", icon: <PlugsConnected size={20} />, href: "/parts#integrations" },
      { id: "help", label: "Help centre", icon: <Lifebuoy size={20} />, href: "/docs" },
    ],
  },
];

export const LOGO = "/brand/talkcaptain-logo-color.svg";
export const MARK = "/brand/talkcaptain-mark-color.svg";

export function StudioShell({ current, crumb, children }: { current: StudioPage; crumb: ReactNode; children: ReactNode }) {
  return (
    <>
      <AppShell
        logoSrc={LOGO}
        markSrc={MARK}
        homeHref="/studio"
        nav={NAV}
        current={current}
        banner={
          <DemoModeBar>Sample workspace: test calls between AI agents, about fictional businesses.</DemoModeBar>
        }
        sidebarFooter={
          <div className="flex flex-col gap-2 rounded-tile bg-surface p-4 inset-ring inset-ring-line">
            <div className="flex items-center justify-between gap-2">
              <p className="t-label text-ink">Demo workspace</p>
              <SampleBadge />
            </div>
            <p className="t-note text-ink-soft">Amy, Jack and Zoe, playing fictional businesses.</p>
          </div>
        }
        topBar={
          <TopBar
            left={
              <>
                <span>Demo workspace</span>
                <span className="text-ink-faint" aria-hidden="true">
                  /
                </span>
                <span className="text-ink">{crumb}</span>
              </>
            }
            right={
              <>
                <SearchInput label="Search calls" placeholder="Search calls" className="hidden w-[260px] desktop:block" />
                <Tooltip label="Help centre" side="bottom">
                  <a
                    href="/docs"
                    aria-label="Help centre"
                    className="flex size-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-surface-muted"
                  >
                    <Question size={20} aria-hidden="true" />
                  </a>
                </Tooltip>
                <Tooltip label="Your account" side="bottom">
                  <button
                    type="button"
                    aria-label="Your account"
                    className="flex size-10 items-center justify-center rounded-full bg-surface text-ink inset-ring inset-ring-line transition-colors hover:bg-surface-muted"
                  >
                    <User size={18} aria-hidden="true" />
                  </button>
                </Tooltip>
              </>
            }
          />
        }
      >
        {children}
      </AppShell>
      <Toaster />
    </>
  );
}
