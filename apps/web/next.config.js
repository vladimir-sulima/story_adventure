/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: [
    '@story-adventure/types',
    '@story-adventure/api-client',
    '@story-adventure/utils',
    '@story-adventure/validation',
  ],
  images: {
    domains: ['localhost'],
  },
};

module.exports = nextConfig;
