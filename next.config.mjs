/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
        port: "",
      },
    ],
  },

  async rewrites() {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
    return [
      // Only proxy routes that live on the Express server.
      // /api/auth/* stays untouched so Better Auth's Next.js route handler works.
      {
        source: "/api/donation-requests/:path*",
        destination: `${apiUrl}/api/donation-requests/:path*`,
      },
      {
        source: "/api/users/:path*",
        destination: `${apiUrl}/api/users/:path*`,
      },
      {
        source: "/api/dashboard/:path*",
        destination: `${apiUrl}/api/dashboard/:path*`,
      },
      {
        source: "/api/donors/:path*",
        destination: `${apiUrl}/api/donors/:path*`,
      },
      {
        source: "/api/fundings/:path*",
        destination: `${apiUrl}/api/fundings/:path*`,
      },
    ];
  },
};

export default nextConfig;
