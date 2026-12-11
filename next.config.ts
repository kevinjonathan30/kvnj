import type { NextConfig } from 'next';

const nextConfig = {
    reactStrictMode: true,
    images: {
        remotePatterns: [{ protocol: 'https', hostname: 'mir-s3-cdn-cf.behance.net' }],
    },
} satisfies NextConfig;

export default nextConfig;
