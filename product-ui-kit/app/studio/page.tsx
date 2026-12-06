import type { Metadata } from "next";
import StudioHome from "@samples/studio/StudioHome";

export const metadata: Metadata = { title: "Agent studio" };

export default function Page() {
  return <StudioHome />;
}
