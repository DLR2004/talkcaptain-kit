import type { Metadata } from "next";
import WebsiteChat from "@samples/website-chat/WebsiteChat";

export const metadata: Metadata = { title: "Website chat" };

export default function Page() {
  return <WebsiteChat />;
}
