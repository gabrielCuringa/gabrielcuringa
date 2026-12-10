import type { Metadata } from "next";
import NotFound from "../not-found";

/**
 * The not-found page as a real route, so the export writes it as a file: scripts/finalize-export.mjs
 * moves the French one (out/fr/404.html) to out/404.html, the page GitHub Pages serves for unknown URLs.
 */
export const metadata: Metadata = { robots: { index: false } };

export default NotFound;
