import type { Metadata } from "next";
import { Gallery } from "./Gallery";

export const metadata: Metadata = { title: "Parts" };

export default function Page() {
  return <Gallery />;
}
