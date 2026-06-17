import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Old DueClock Blogs -> DueClock Project Case Study
      { source: '/blog/dueclock', destination: '/projects/dueclock', permanent: true },
      { source: '/blog/dueclock-pwa', destination: '/projects/dueclock', permanent: true },
      { source: '/blog/dueclock-multi-tenancy', destination: '/projects/dueclock', permanent: true },
      
      // Old Aomi Blogs -> Aomi Project Case Study
      { source: '/blog/aomi-editorial', destination: '/projects/aomi-editorial', permanent: true },
      { source: '/blog/aomi-image-refactor', destination: '/projects/aomi-editorial', permanent: true },
      
      // Old Auth Blogs -> Generalized Auth Blog
      { source: '/blog/aomi-authentication', destination: '/blog/the-reality-of-authentication', permanent: true },
      { source: '/blog/aomi-auth-cache', destination: '/blog/the-reality-of-authentication', permanent: true },
    ];
  },
};

export default nextConfig;
