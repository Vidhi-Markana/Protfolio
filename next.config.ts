import { existsSync } from "node:fs";
import { networkInterfaces } from "node:os";
import type { NextConfig } from "next";

// The router can hand this computer a new address at any time, so look it up instead of typing
// it in. Lets phones and other devices on the same network open the dev server.
const localAddresses = Object.values(networkInterfaces())
  .flatMap((addresses) => addresses ?? [])
  .filter(({ family, internal }) => family === "IPv4" && !internal)
  .map(({ address }) => address);

// Resume buttons appear once this file exists (restart the dev server after adding it)
const resume = "/assets/Vidhi_Markana_Resume.pdf";

const nextConfig: NextConfig = {
  env: { RESUME_URL: existsSync(`public${resume}`) ? resume : "" },
  allowedDevOrigins: localAddresses,
  // The standard name is llms.txt; people also try the singular
  async redirects() {
    return [{ source: "/llm.txt", destination: "/llms.txt", permanent: true }];
  },
};

export default nextConfig;
