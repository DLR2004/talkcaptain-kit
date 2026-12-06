import type { Metadata } from "next";
import CallRecord from "@samples/call-record/CallRecord";

export const metadata: Metadata = { title: "Call record" };

export default function Page() {
  return <CallRecord />;
}
