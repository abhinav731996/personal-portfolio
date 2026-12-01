/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  output: 'export',
   experimental: {
    ppr: false, // Remove this line or set to false
  },
};

export default nextConfig;
