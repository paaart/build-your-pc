// next.config.mjs
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "www.nvidia.com", pathname: "/**" },
      { protocol: "https", hostname: "www.amd.com", pathname: "/**" },
      { protocol: "https", hostname: "resource.logitech.com", pathname: "/**" },
      { protocol: "https", hostname: "media.kingston.com", pathname: "/**" },
      { protocol: "https", hostname: "dlcdnwebimgs.asus.com", pathname: "/**" },
      { protocol: "https", hostname: "www.corsair.com", pathname: "/**" },
      { protocol: "https", hostname: "asset.msi.com", pathname: "/**" },
      // keep picsum/wikimedia if you still use them:
      { protocol: "https", hostname: "upload.wikimedia.org", pathname: "/**" },
      { protocol: "https", hostname: "picsum.photos", pathname: "/**" },
    ],
  },
};
export default nextConfig;
