import type { Metadata } from "next";
import LiveTestCall from "@samples/live-test/LiveTestCall";

export const metadata: Metadata = { title: "Live test call" };

export default function Page() {
  return <LiveTestCall />;
}
