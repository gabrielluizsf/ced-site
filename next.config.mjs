/** @type {import('next').NextConfig} */
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export default {
  output: 'export',
  env: { SITE_FALLBACK_URL: vercelHost ? `https://${vercelHost}` : '' },
  experimental: { cpus: 1, workerThreads: false },
};
