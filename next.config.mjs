/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    qualities: [75, 90],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.ytimg.com",
        pathname: "/vi/**",
      },
    ],
  },
  async redirects() {
    // Blog posts about the academy were renamed to remove "in-morocco" from
    // their slugs now that the academy serves learners worldwide. Preserve any
    // existing links with permanent redirects in every locale.
    const renamedPosts = [
      [
        "coding-courses-for-kids-in-morocco-online-and-live",
        "coding-classes-for-kids-online-live",
      ],
      [
        "english-coding-classes-for-kids-in-morocco",
        "english-coding-classes-for-kids-online",
      ],
    ];
    return renamedPosts.flatMap(([from, to]) =>
      ["en", "fr", "ar"].map((lang) => ({
        source: `/${lang}/blog/${from}`,
        destination: `/${lang}/blog/${to}`,
        permanent: true,
      }))
    );
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
          },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
