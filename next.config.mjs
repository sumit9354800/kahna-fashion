/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Allow Unsplash placeholder photos. Add your own CDN / Shopify / Firebase host here later.
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
    formats: ["image/avif", "image/webp"],
    // Small device sizes first – most customers are on budget Android phones.
    deviceSizes: [360, 414, 640, 768, 1024, 1280, 1600],
  },
};
export default nextConfig;
