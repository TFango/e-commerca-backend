import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  serverExternalPackages: ["sequelize", "pg", "pg-hstore"],
  reactCompiler: true,
};

export default nextConfig;
