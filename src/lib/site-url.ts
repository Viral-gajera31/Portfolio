/**
 * Resolves the canonical site URL across local development, Vercel deployments, and explicit env config.
 */
export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, '');

  const vercelHost =
    process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim() ||
    process.env.VERCEL_URL?.trim();
  if (vercelHost) {
    return vercelHost.startsWith('http')
      ? vercelHost.replace(/\/+$/, '')
      : `https://${vercelHost.replace(/\/+$/, '')}`;
  }

  return 'http://localhost:3000';
}
