/** @type {import('next').NextConfig} */
const nextConfig = {
  // ... other configurations ...
  reactStrictMode: true, // Optional: Helps with catching potential issues

  webpackDevMiddleware: config => {
    config.watchOptions = {
      poll: 1000, // Poll every second
      aggregateTimeout: 300, // Delay before rebuilding
    }
    return config
  },
}

module.exports = nextConfig;