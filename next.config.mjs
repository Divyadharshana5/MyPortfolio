/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  async redirects() {
    return [
      { source: "/Work", destination: "/#projects", permanent: false },
      { source: "/Services", destination: "/#services", permanent: false },
      { source: "/Contact", destination: "/#contact", permanent: false },
    ];
  },
  images: {
    qualities: [75, 100],
  },
};

export default nextConfig;
