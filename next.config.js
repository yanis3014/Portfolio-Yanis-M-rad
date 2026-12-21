/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Les anciennes pages mènent à la bonne partie de la page unique.
  async redirects() {
    return [
      { source: '/projects', destination: '/#projets', permanent: true },
      { source: '/projects/:slug', destination: '/#projets', permanent: true },
      { source: '/about', destination: '/#profil', permanent: true },
      { source: '/contact', destination: '/#contact', permanent: true },
    ];
  },
};

module.exports = nextConfig;
