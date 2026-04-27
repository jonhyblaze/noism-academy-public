/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    // Forces the build to use fewer threads, reducing API load on hygraph
    workerThreads: false,
    cpus: 1
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "eu-central-1-shared-euc1-02.graphassets.com",
        pathname: "/**"
      },
      {
        protocol: "https",
        hostname: "eu-west-2.graphassets.com",
        pathname: "/**"
      }
    ],
    minimumCacheTTL: 2678400, // Cache for 31 days
    deviceSizes: [
      375, // Small mobile
      640, // Mobile
      768, // Tablet
      1024, // Small laptop
      1280, // Laptop
      1440, // Desktop
      1920, // Large desktop
      2560 // 4K
    ],
    imageSizes: [
      16, // Favicon
      32, // Small icons
      64, // Icons
      96, // Thumbnails
      128, // Small images
      256, // Medium images
      384, // Large thumbnails
      512, // Hero images on mobile
      640, // Gallery images on mobile
      750, // Gallery images on tablet
      828, // Gallery images on laptop
      1080, // Gallery images on desktop
      1200, // Split layout images
      1920 // Full-width hero images
    ]
  }
}

export default nextConfig
