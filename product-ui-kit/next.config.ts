import type { NextConfig } from "next";

// The playground for the kit. Nothing here ships to a product: copy kit/ (and docs/, if you need
// help pages) into the product's own app.
const config: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Keeps screenshots clean; errors still show
  devIndicators: false,
  // Don't write an AGENTS.md here: the kit's own rules live at the repo root
  agentRules: false,
};

export default config;
