import type { ReactNode } from "react";
import { cn } from "../lib/cn";
import { StatusDot, type StatusKind } from "../ui/Badge";

/*
 * An agent, as on talkcaptain.com's home hero: the character, the name, the role, one line about
 * what it does, its status and two pill buttons ("Talk live", "Hear a call"). Centred from 810 px;
 * on phones the character sits beside the words, so three cards don't fill three screens.
 *
 * The cast (design-system/brand/facts.md): Amy, "Receptionist"; Jack, "Sales qualifier" (drawn by
 * the Captain, and the featured middle card); Zoe, "Customer support". Card order: Amy, Jack, Zoe.
 * They're AI demo agents, never people and never a client's own agent. Pass the character from
 * the brand's web kit: <Character who="amy" /> (or "captain" for Jack, "zoe"). One live Captain
 * per screen: anywhere else on the same screen, use a still from design-system/captain/.
 */
export function AgentCard({
  name,
  role,
  line,
  character,
  featured = false,
  status,
  note,
  actions,
  badge,
  className,
}: {
  name: string;
  role: string;
  /** What the agent does, from facts.md */
  line: string;
  /** <Character who=… className="w-full" /> or a still <img> */
  character: ReactNode;
  /** Jack's card in the middle: a larger character and name */
  featured?: boolean;
  status?: { kind: StatusKind; label: string };
  /** A short line under the status, e.g. which fictional business it's playing */
  note?: ReactNode;
  /** Two buttons at most: the primary first */
  actions?: ReactNode;
  badge?: ReactNode;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "relative grid h-full min-w-0 grid-cols-[88px_minmax(0,1fr)] content-start gap-x-4 gap-y-3 rounded-band border border-line bg-surface p-5 text-left",
        "tablet:flex tablet:flex-col tablet:items-center tablet:gap-4.5 tablet:px-6 tablet:pt-[30px] tablet:pb-6 tablet:text-center",
        className,
      )}
    >
      {badge && <div className="absolute top-4 right-4">{badge}</div>}
      <div className="row-span-3 flex w-[88px] items-start justify-center pt-1 tablet:h-[176px] tablet:w-auto tablet:items-end tablet:pt-0">
        <div className={cn("w-full", featured ? "tablet:w-[156px] desktop:w-[168px]" : "tablet:w-[140px] desktop:w-[148px]")}>{character}</div>
      </div>
      <div className="flex flex-col gap-1">
        <h3 className={cn("text-[20px] leading-[1.25] font-medium tracking-[-0.02em] text-ink", featured ? "tablet:text-[24px]" : "tablet:text-[21px]")}>{name}</h3>
        <p className="text-[12px] leading-[1.2] font-medium tracking-[0.08em] text-ink-soft uppercase">{role}</p>
      </div>
      <p className="max-w-[280px] text-[15px] leading-[1.5] text-ink-soft">{line}</p>
      {(status || note) && (
        <div className="flex flex-col gap-1.5 tablet:items-center">
          {status && <StatusDot kind={status.kind}>{status.label}</StatusDot>}
          {note && <p className="t-note text-ink-soft">{note}</p>}
        </div>
      )}
      {actions && <div className="col-span-2 mt-auto flex w-full flex-wrap gap-2 pt-1 [&>*]:flex-1">{actions}</div>}
    </article>
  );
}
