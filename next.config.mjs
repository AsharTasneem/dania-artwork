import { withPayload } from '@payloadcms/next/withPayload'

// Hosts that may serve images through Next's image optimiser: this site, local development, and the
// media bucket when one is configured. Uploads on this server use relative addresses and need no entry.
const hostOf = (value) => {
  try {
    return new URL(value).hostname
  } catch {
    return null
  }
}
const imageHosts = [
  hostOf(process.env.NEXT_PUBLIC_SERVER_URL),
  hostOf(process.env.S3_ENDPOINT),
  process.env.S3_PUBLIC_HOST, // the public address of the media bucket or CDN, if it differs from S3_ENDPOINT
  ...(process.env.NODE_ENV === 'production' ? [] : ['localhost']),
]
  .filter(Boolean)
  .filter((host, index, all) => all.indexOf(host) === index)

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
  ...(process.env.NODE_ENV === 'production'
    ? [{ key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' }]
    : []),
]

/** @type {import('next').NextConfig} */
const nextConfig = {
  // A second server (for example a test run) can use its own folder: NEXT_DIST_DIR=.next-test.
  // Two servers sharing one build folder overwrite each other's files and both break.
  distDir: process.env.NEXT_DIST_DIR || '.next',
  reactStrictMode: false,
  images: {
    remotePatterns: imageHosts.flatMap((hostname) => [
      { protocol: 'https', hostname },
      ...(hostname === 'localhost' ? [{ protocol: 'http', hostname }] : []),
    ]),
  },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }]
  },
}

export default withPayload(nextConfig)
