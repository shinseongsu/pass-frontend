import path from 'node:path';
import type { NextConfig } from 'next';
import { createVanillaExtractPlugin } from '@vanilla-extract/next-plugin';

const withVanillaExtract = createVanillaExtractPlugin({
  unstable_turbopack: { mode: 'auto' },
});

const config: NextConfig = {
  poweredByHeader: false,
  // The pnpm workspace root, so shared packages under packages/ resolve.
  turbopack: { root: path.resolve(__dirname, '../..') },
  devIndicators: false,
  async rewrites() {
    // Admin screens only talk to the admin API through the gateway.
    return [{ source: '/admin/v1/:path*', destination: 'http://127.0.0.1:8080/admin/v1/:path*' }];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'no-referrer' },
          { key: 'Cache-Control', value: 'no-store' },
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
        ],
      },
    ];
  },
};
export default withVanillaExtract(config);
