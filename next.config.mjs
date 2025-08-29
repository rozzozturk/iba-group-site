/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export for cPanel/Apache (outputs to ./out)
  output: 'export',
  trailingSlash: false,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
