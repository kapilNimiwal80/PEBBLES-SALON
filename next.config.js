/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      { source: "/:path*.html", destination: "/:path*" }
    ];
  }
};

module.exports = nextConfig;
