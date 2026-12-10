/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: '/offerings', destination: '/products', permanent: true },
      { source: '/services', destination: '/solutions', permanent: true },
      // Product pages were combined into a single /products page
      { source: '/products/resolute-eagle', destination: '/products#aircraft', permanent: true },
      { source: '/products/payloads', destination: '/products#payloads', permanent: true },
      { source: '/products/payloads/:slug', destination: '/products#:slug', permanent: true },
      { source: '/products/radios', destination: '/products#radios', permanent: true },
      { source: '/products/radios/:slug', destination: '/products#:slug', permanent: true },
      { source: '/products/accessories', destination: '/products#ground-segment', permanent: true },
      { source: '/products/support', destination: '/products#support', permanent: true },
    ]
  },
}

module.exports = nextConfig