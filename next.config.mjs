/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  output: 'standalone',
  
  images: {
    domains: [
      "flagcdn.com",
      "localhost",
      "192.168.1.27",
      "192.168.1.51",
      "72.61.243.74",  // ✅ ADD YOUR VPS IP HERE
    ],
  },
  
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || 'http://72.61.243.74:5000',
  },
};

export default nextConfig;