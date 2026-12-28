/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  serverExternalPackages: ["@react-pdf/renderer", "pdfkit"],
  outputFileTracingIncludes: {
    "/resume.pdf": [
      "./node_modules/pdfkit/js/standard-fonts/**/*",
      "./node_modules/pdfkit/js/data/**/*",
    ],
  },
  async redirects() {
    return [
      {
        source: "/projects",
        destination: "/#projects",
        permanent: true,
      },
      {
        source: "/skills",
        destination: "/#focus",
        permanent: true,
      },
      {
        source: "/contact",
        destination: "/#contact",
        permanent: true,
      },
    ];
  },
};

const { PHASE_PRODUCTION_BUILD } = require("next/constants");
const { createHash } = require("node:crypto");

module.exports = (phase) => {
  if (phase !== PHASE_PRODUCTION_BUILD) return nextConfig;
  const { TWIN_MODE, TWIN_COMPILER_INPUT, TWIN_TOKEN } = process.env;
  const { VERCEL, VERCEL_ENV } = process.env;
  if (
    (VERCEL_ENV !== undefined || VERCEL === "1") &&
    VERCEL_ENV !== "production" &&
    (TWIN_MODE === "required" || TWIN_COMPILER_INPUT !== undefined)
  )
    throw new Error("Private twin preview forbidden");
  if (TWIN_TOKEN !== undefined)
    throw new Error("Use yarn build with build-only credentials");
  if (TWIN_MODE === undefined || TWIN_MODE === "public") return nextConfig;
  if (
    TWIN_MODE !== "required" ||
    process.env.TURBOPACK ||
    !TWIN_COMPILER_INPUT ||
    createHash("sha256").update(TWIN_COMPILER_INPUT).digest("hex") !==
      "57e4ce0b6e34592330353d758a7371fb10e3e188dbabaec119dc83657901a4f3"
  ) {
    throw new Error(
      "Private builds require the pinned input via yarn build (webpack)",
    );
  }
  return {
    ...nextConfig,
    webpack(config, { isServer, nextRuntime, webpack }) {
      if (isServer && nextRuntime === "nodejs") {
        // Do not persist this compilation in the shared webpack build cache.
        config.cache = false;
        config.plugins.push(
          new webpack.DefinePlugin({
            __PORTFOLIO_PROFILE_V1__: JSON.stringify(TWIN_COMPILER_INPUT),
          }),
        );
      }
      return config;
    },
  };
};
