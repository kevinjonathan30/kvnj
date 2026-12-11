import type { NextConfig } from 'next';

const nextConfig = {
    reactStrictMode: true,
    images: {
        domains: ['mir-s3-cdn-cf.behance.net'],
    },
} satisfies NextConfig;

export default nextConfig;
