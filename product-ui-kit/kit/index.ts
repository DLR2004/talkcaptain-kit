// TalkCaptain product UI kit v1.0. Copy this folder into the product (e.g. src/kit/), import
// tokens.css after Tailwind in the global stylesheet, load Satoshi from Fontshare, then:
//   import { AppShell, Button, CallDetail, SampleBadge } from "@/kit";
// Every part is also importable from its own file. The kit imports React and
// @phosphor-icons/react only; characters, the voice wave and the logo come in as props.

export { cn } from "./lib/cn";
export { formatTime, formatBytes, barHeights } from "./lib/format";
export { toast, dismissToast, type ToastItem, type ToastTone } from "./lib/toast";
export { usePlayback, type Playback } from "./lib/playback";

// Interface parts
export { Button, ButtonLink, buttonClass, BUTTON_VARIANTS, type ButtonVariant, type ButtonSize } from "./ui/Button";
export { IconChip } from "./ui/IconChip";
export { Card } from "./ui/Card";
export { Badge, StatusDot, type BadgeTone, type StatusKind } from "./ui/Badge";
export { Input, Select, SearchInput, Toggle } from "./ui/Field";
export { Tabs, tabPanelProps, type TabOption } from "./ui/Tabs";
export { Table, type Column } from "./ui/Table";
export { AppShell, TopBar, type NavGroup, type NavItem } from "./ui/AppShell";
export { PageHeader } from "./ui/PageHeader";
export { StatCard } from "./ui/StatCard";
export { EmptyState } from "./ui/EmptyState";
export { Toaster, ToastView } from "./ui/Toast";
export { Modal } from "./ui/Modal";
export { Tooltip } from "./ui/Tooltip";

// Conversation parts
export { AgentCard } from "./conversation/AgentCard";
export { CallRow } from "./conversation/CallRow";
export { CallDetail, type CallAction, type CallSummary } from "./conversation/CallDetail";
export { TranscriptLine, type TranscriptLineData, type Speaker } from "./conversation/TranscriptLine";
export { PlayButton, Waveform } from "./conversation/Player";
export { LiveCallPanel, type LiveState } from "./conversation/LiveCallPanel";
export { ChatPanel, ChatLauncher, type ChatMessage } from "./conversation/ChatPanel";
export {
  KnowledgeBaseList,
  KNOWLEDGE_TYPES,
  KNOWLEDGE_MAX_BYTES,
  type KnowledgeDoc,
  type KnowledgeDocType,
} from "./conversation/KnowledgeBaseList";
export { TestRunTable, TEST_CHECKS, type TestRun, type TestCheck, type TestReview } from "./conversation/TestRunTable";
export { CampaignTable, type Campaign } from "./conversation/CampaignTable";
export { IntegrationsGrid, INTEGRATIONS, type IntegrationName } from "./conversation/IntegrationsGrid";

// Honest-demo pieces
export { SampleBadge, DemoModeTag, DemoModeBar, TheirData } from "./demo/Honesty";
