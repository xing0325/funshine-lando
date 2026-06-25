/**
 * Public base path for assets (must match `basePath` in next.config.ts).
 * GitHub Pages serves this project under /funshine-lando/.
 */
export const BASE_PATH = "/funshine-lando";

/** Prefix a public asset path with the deployment base path. */
export function asset(path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${clean}`;
}
