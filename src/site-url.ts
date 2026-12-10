/**
 * The site's public address, from the SITE_URL environment variable (see .env.example): metadataBase,
 * the sitemap, robots.txt and the structured data build absolute URLs on it. It may include a path
 * (https://gabrielcuringa.github.io/gabrielcuringa while the domain is not set up): next.config.ts
 * then serves the whole site under that path (`basePath`). Server-side only.
 */
export const siteUrl = readSiteUrl();

function readSiteUrl(): string {
  const value = process.env.SITE_URL;
  if (!value) {
    throw new Error("SITE_URL is not set: copy .env.example to .env, or set it on the host.");
  }
  // One spelling everywhere: origin and path, no trailing slash.
  const url = new URL(value);
  return `${url.origin}${url.pathname}`.replace(/\/$/, "");
}
