/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      // ─── Zillow (Temporary/Development images) ──────────────────────────────
      {
        protocol: 'https',
        hostname: 'photos.zillowstatic.com',
      },
      {
        protocol: 'https',
        hostname: 'nyssaskitchen.com',
      },
      {
        protocol: 'https',
        hostname: 'plus.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'images.downeast.com',
      },
      {
        protocol: 'https',
        hostname: 'visitmaine.com',
      },
      {
        protocol: 'https',
        hostname: 'unnecessaryclimb.wordpress.com',
      },
      {
        protocol: 'https',
        hostname: 'www.countryinnmaine.com',
      },
      {
        protocol: 'https',
        hostname: 'images.imagerenderer.com',
      },
      {
        protocol: 'https',
        hostname: 'summerfeet.net',
      },
      {
        protocol: 'https',
        hostname: 'wolfcoveinn.com',
      },
      {
        protocol: 'https',
        hostname: 'images.imagerenderer.com',
      },
      // ─── Cloudinary ───────────────────────────────────────────────────────────
      // TODO: Replace 'your-cloud-name' with your Cloudinary cloud name
      // Sign up free at https://cloudinary.com
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        pathname: '/your-cloud-name/**',
      },
      // ─── Supabase Storage ─────────────────────────────────────────────────────
      // TODO: Replace 'your-project-ref' with your Supabase project reference
      {
        protocol: 'https',
        hostname: '*.supabase.co',
        pathname: '/storage/v1/object/public/**',
      },
      // ─── Unsplash (placeholder images during development) ────────────────────
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },

  // Redirect /experiences to /rooms (experiences feature coming soon)
  async redirects() {
    return [
      {
        source: '/experiences',
        destination: '/rooms',
        permanent: false,
      },
    ];
  },

  // Security headers
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
    ];
  },
};

module.exports = nextConfig;