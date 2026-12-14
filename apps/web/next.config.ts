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
    // Live streams and the stream's symbol list go to the stream gateway (8180); every other /api call to 8080.
    // The first matching rule wins, so the stream paths come first.
    const stream = 'http://127.0.0.1:8180';
    return [
      { source: '/api/v1/market/stream', destination: `${stream}/api/v1/market/stream` },
      { source: '/api/v1/market/streams/:path*', destination: `${stream}/api/v1/market/streams/:path*` },
      { source: '/api/v1/accounts/stream', destination: `${stream}/api/v1/accounts/stream` },
      { source: '/api/:path*', destination: 'http://127.0.0.1:8080/api/:path*' },
    ];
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
        ],
      },
    ];
  },
};
export default withVanillaExtract(config);
