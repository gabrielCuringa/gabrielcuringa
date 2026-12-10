import type { MetadataRoute } from "next";
import { siteUrl } from "@/site-url";

/** Written as a file at build time: the static export has no server. */
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
