/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: '/offerings', destination: '/products', permanent: true },
      { source: '/services', destination: '/solutions', permanent: true },
    ]
  },
}

module.exports = nextConfig
