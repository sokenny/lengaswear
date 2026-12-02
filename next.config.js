/** @type {import('next').NextConfig} */

const nextConfig = {
  reactStrictMode: true,
  agentRules: false,
  sassOptions: {
    silenceDeprecations: ["import", "global-builtin"],
  },
}

module.exports = nextConfig
