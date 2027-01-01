import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // The images in public/assets are already compressed at the size they are shown.
  images: { unoptimized: true },
  // Stops `next dev` from writing its own AGENTS.md into the project.
  agentRules: false,
}

export default nextConfig
