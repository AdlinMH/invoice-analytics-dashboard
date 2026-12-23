/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingRoot: import.meta.dirname,
  // Load the Excel reader with Node instead of bundling its optional AWS dependency.
  serverExternalPackages: ["read-excel-file"],
  // The API routes read the sample workbook at runtime, so it must be deployed with them.
  outputFileTracingIncludes: {
    "/api/v1/**": ["./src/app/data-sources/*.xlsx"],
  },
}

export default nextConfig
