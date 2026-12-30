module.exports = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
    ];
  },
  async redirects() {
    return [
      {
        source: '/en',
        destination: '/',
        permanent: true,
      },
      {
        source: '/en/:path*',
        destination: '/:path*',
        permanent: true,
      },
      {
        source: '/calculator',
        destination: '/projects/tax-calculator-crc',
        permanent: true,
      },
      {
        source: '/calculadora-deducciones',
        destination: '/es/projects/tax-calculator-crc',
        permanent: true,
      },
      {
        source: '/calculadora',
        destination: '/es/projects/tax-calculator-crc',
        permanent: true,
      },
      {
        source: '/images/sig-arturo-photo.png',
        destination: '/images/sig/sig-arturo-photo.png',
        permanent: true,
      },
    ];
  },
};

// https://securityheaders.com
const ContentSecurityPolicy = `
  default-src 'self';
  script-src 'self' 'unsafe-eval' 'unsafe-inline' *.youtube.com *.vimeo.com *.twitter.com *.x.com *.googletagmanager.com *.google-analytics.com *.googlesyndication.com *.adtrafficquality.google adtrafficquality.google *.google.com *.googleadservices.com;
  child-src *.youtube.com *.youtube-nocookie.com *.vimeo.com *.google.com *.twitter.com *.x.com *.googlesyndication.com *.doubleclick.net;
  frame-src *.youtube.com *.youtube-nocookie.com *.vimeo.com *.google.com *.twitter.com *.x.com *.googlesyndication.com *.doubleclick.net *.adtrafficquality.google adtrafficquality.google giscus.app;
  style-src 'self' 'unsafe-inline' *.googleapis.com;
  img-src * blob: data:;
  media-src 'none';
  connect-src *;
  font-src 'self' *.gstatic.com;
`;

const securityHeaders = [
  // https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP
  {
    key: 'Content-Security-Policy',
    value: ContentSecurityPolicy.replace(/\n/g, ''),
  },
  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Referrer-Policy
  {
    key: 'Referrer-Policy',
    value: 'origin-when-cross-origin',
  },
  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Frame-Options
  {
    key: 'X-Frame-Options',
    value: 'DENY',
  },
  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Content-Type-Options
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff',
  },
  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-DNS-Prefetch-Control
  {
    key: 'X-DNS-Prefetch-Control',
    value: 'on',
  },
  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Strict-Transport-Security
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=31536000; includeSubDomains; preload',
  },
  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Feature-Policy
  // Opt-out of Google FLoC: https://amifloced.org/
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
  },
];
