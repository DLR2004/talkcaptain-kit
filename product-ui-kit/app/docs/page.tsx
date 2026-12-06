import type { Metadata } from "next";
import { SampleHelpArticle } from "@docs/sample-article";

export const metadata: Metadata = { title: "Help centre" };

export default function Page() {
  return <SampleHelpArticle />;
}
