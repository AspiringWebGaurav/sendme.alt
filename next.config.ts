import type { NextConfig } from 'next'

const config: NextConfig = {
    reactStrictMode: true,
    poweredByHeader: false,
    compress: true,
    productionBrowserSourceMaps: false,
    images: {
        unoptimized: true,
    },
    serverExternalPackages: ['firebase-admin'],
    experimental: {
        optimizePackageImports: ['lucide-react', 'framer-motion'],
    },
    outputFileTracingExcludes: {
        '*': [
            'public/**',
            'node_modules/@playwright/**',
            'node_modules/playwright-core/**',
            'node_modules/@vitest/**',
            'node_modules/vitest/**',
            'node_modules/typescript/**',
            'node_modules/eslint/**',
            'node_modules/eslint-config-next/**',
            'node_modules/@swc/**',
            'node_modules/@img/sharp*/**',
            'node_modules/sharp/**',
            'tests/**',
            'test-results/**',
            'playwright-report/**',
            '.git/**',
        ],
    },

    // Redirects for desktop app links & canonical legal shortcuts
    async redirects() {
        return [
            {
                source: '/terms',
                destination: '/legal/terms',
                permanent: true,
            },
            {
                source: '/privacy',
                destination: '/legal/privacy',
                permanent: true,
            },
            {
                source: '/aup',
                destination: '/legal/aup',
                permanent: true,
            },
            {
                source: '/aou',
                destination: '/legal/aup',
                permanent: true,
            },
        ]
    },

    // Headers for security & Vercel Edge CDN caching
    async headers() {
        return [
            {
                source: '/(.*)',
                headers: [
                    {
                        key: 'X-DNS-Prefetch-Control',
                        value: 'on'
                    },
                    {
                        key: 'X-Frame-Options',
                        value: 'SAMEORIGIN'
                    },
                    {
                        key: 'X-Content-Type-Options',
                        value: 'nosniff'
                    },
                    {
                        key: 'Referrer-Policy',
                        value: 'origin-when-cross-origin'
                    },
                    {
                        key: 'Strict-Transport-Security',
                        value: 'max-age=63072000; includeSubDomains; preload'
                    },
                    {
                        key: 'Permissions-Policy',
                        value: 'camera=(), microphone=(), geolocation=()'
                    },
                ],
            },
            {
                source: '/_next/static/(.*)',
                headers: [
                    {
                        key: 'Cache-Control',
                        value: 'public, max-age=31536000, immutable',
                    },
                ],
            },
            {
                source: '/:path*(ico|png|jpg|jpeg|svg|webp|avif|woff|woff2|ttf|otf|eot)',
                headers: [
                    {
                        key: 'Cache-Control',
                        value: 'public, max-age=31536000, immutable',
                    },
                ],
            },
            {
                source: '/(download|uninstalled|legal/.*)',
                headers: [
                    {
                        key: 'Cache-Control',
                        value: 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800',
                    },
                ],
            },
        ]
    },
}

export default config
