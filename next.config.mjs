/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "shopping.phinf.naver.net",
      },
      {
        protocol: "https",
        hostname: "shop-phinf.pstatic.net",
      },
      {
        protocol: "https",
        hostname: "*.pstatic.net",
      },
    ],
  },
};

export default nextConfig;
