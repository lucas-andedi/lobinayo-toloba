/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Serveur autonome (.next/standalone) pour le VPS : lobinayo/deployer-frontend.sh toloba.
  output: 'standalone',
};

export default nextConfig;
