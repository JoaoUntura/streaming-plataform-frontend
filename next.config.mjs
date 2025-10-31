/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: '**.googleusercontent.com',
      }
    ],
    unoptimized: true,
  },
}

export default nextConfig
