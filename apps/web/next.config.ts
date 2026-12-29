import path from 'node:path';
import type { NextConfig } from 'next';

const apiUrl = process.env.INTERNAL_API_URL ?? 'http://localhost:4000';

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(import.meta.dirname, '../..'),
  poweredByHeader: false,
  typedRoutes: true,

  // Браузер видит один адрес: сайт сам передаёт запросы серверу, поэтому cookie остаются своими
  async rewrites() {
    return [{ source: '/api/:path*', destination: `${apiUrl}/api/:path*` }];
  },

  async headers() {
    return [
      {
        source: '/((?!api).*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          {
            key: 'Content-Security-Policy',
            // В окне на сайте открывается только официальный сервис результатов
            value: [
              "base-uri 'self'",
              "form-action 'self'",
              "frame-ancestors 'none'",
              "object-src 'none'",
              'frame-src https://checkege.rustest.ru',
            ].join('; '),
          },
        ],
      },
    ];
  },
};

export default nextConfig;
