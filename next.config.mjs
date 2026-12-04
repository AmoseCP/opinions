/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: '/login', destination: '/auth/login', permanent: true },
      ...['q', 'topic', 'page'].map((key) => ({
        source: '/',
        has: [{ type: 'query', key }],
        destination: '/posts',
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
