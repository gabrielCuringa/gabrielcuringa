/**
 * Production origin, from the SITE_URL environment variable (see .env.example): metadataBase, the
 * sitemap, robots.txt and the structured data build absolute URLs on it. Server-side only: client
 * components never need it, and a non-NEXT_PUBLIC_ variable is not sent to the browser.
 */
export const siteUrl = readSiteUrl();

function readSiteUrl(): string {
  const value = process.env.SITE_URL;
  if (!value) {
    throw new Error("SITE_URL is not set: copy .env.example to .env, or set it on the host.");
  }
  // One spelling everywhere: origin only, no trailing slash.
  return new URL(value).origin;
}
