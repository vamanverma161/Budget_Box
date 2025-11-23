/** @type {import('next').NextConfig} */
const nextConfig = {
  // Configure Next.js to allow JavaScript files
  experimental: {
    // Remove the invalid js key
  },
  // Add proper configuration for JavaScript files
  pageExtensions: ['js', 'jsx', 'ts', 'tsx']
};

module.exports = nextConfig;