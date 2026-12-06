import type { ReactNode } from "react";
import {
  AddressBook,
  CalendarBlank,
  CalendarCheck,
  ChatCircleDots,
  ChatsCircle,
  CreditCard,
  FlowArrow,
  Hash,
  Headset,
  Phone,
  Storefront,
  Table,
  TreeStructure,
  UsersThree,
} from "@phosphor-icons/react/dist/ssr";
import { cn } from "../lib/cn";

/*
 * The tools agents connect to: exactly the list on talkcaptain.com/integrations (facts.md), shown
 * as names with a Phosphor icon for what each does. Never their logos: third-party logos aren't
 * in this kit, and Phosphor's own brand icons count as logos too. "Anything with an API or webhook
 * can be connected, including your own internal tools."
 */
export const INTEGRATIONS = [
  { name: "HubSpot", kind: "CRM", icon: <AddressBook size={20} /> },
  { name: "Salesforce", kind: "CRM", icon: <UsersThree size={20} /> },
  { name: "Google Calendar", kind: "Calendar", icon: <CalendarBlank size={20} /> },
  { name: "Calendly", kind: "Bookings", icon: <CalendarCheck size={20} /> },
  { name: "Google Sheets", kind: "Sheets", icon: <Table size={20} /> },
  { name: "Zendesk", kind: "Help desk", icon: <Headset size={20} /> },
  { name: "Intercom", kind: "Help desk", icon: <ChatCircleDots size={20} /> },
  { name: "Slack", kind: "Team chat", icon: <Hash size={20} /> },
  { name: "WhatsApp", kind: "Messaging", icon: <ChatsCircle size={20} /> },
  { name: "Shopify", kind: "Shop", icon: <Storefront size={20} /> },
  { name: "Stripe", kind: "Payments", icon: <CreditCard size={20} /> },
  { name: "Twilio", kind: "Phone system", icon: <Phone size={20} /> },
  { name: "Zapier", kind: "Automation", icon: <FlowArrow size={20} /> },
  { name: "n8n", kind: "Automation", icon: <TreeStructure size={20} /> },
] as const satisfies ReadonlyArray<{ name: string; kind: string; icon: ReactNode }>;

export type IntegrationName = (typeof INTEGRATIONS)[number]["name"];

export function IntegrationsGrid({
  connected = [],
  only,
  columns = "default",
  className,
}: {
  /** Tools this workspace uses: they show "Connected" (with a Sample badge nearby if made up) */
  connected?: readonly IntegrationName[];
  /** Show only these tools */
  only?: readonly IntegrationName[];
  columns?: "default" | "narrow";
  className?: string;
}) {
  const list = only ? INTEGRATIONS.filter((t) => only.includes(t.name)) : INTEGRATIONS;
  return (
    <ul
      className={cn(
        "grid grid-cols-1 gap-3",
        columns === "default" ? "min-[480px]:grid-cols-2 tablet:grid-cols-3 desktop:grid-cols-4" : "min-[480px]:grid-cols-2",
        className,
      )}
    >
      {list.map((t) => {
        const on = connected.includes(t.name);
        return (
          <li key={t.name} className="flex min-h-[68px] items-center gap-3 rounded-tile bg-canvas px-4 py-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-surface text-ink inset-ring inset-ring-line" aria-hidden="true">
              {t.icon}
            </span>
            <span className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className="t-label text-ink">{t.name}</span>
              <span className="t-note text-ink-soft">{t.kind}</span>
            </span>
            {on && (
              <span className="inline-flex shrink-0 items-center gap-1.5 t-note text-ink-soft">
                <span className="size-2 rounded-full bg-success" aria-hidden="true" />
                Connected
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
