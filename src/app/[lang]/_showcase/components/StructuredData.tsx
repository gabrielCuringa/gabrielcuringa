import { business, contact, skillGroups } from "@/content/shared";
import { localePath, locales, ogImagePath } from "@/i18n/config";
import { siteUrl } from "@/site-url";
import { getLocale } from "@/i18n/get-dictionary";
import type { Dictionary } from "@/i18n/types";

/**
 * schema.org description of the business, the person behind it and the site, as JSON-LD: what search
 * engines read for local results and the knowledge panel. The `@id`s tie the three nodes together.
 */
export const StructuredData = async ({
  meta,
  jobTitle,
}: {
  meta: Dictionary["meta"];
  jobTitle: string;
}) => {
  const locale = await getLocale();
  const pageUrl = `${siteUrl}${localePath(locale)}`;
  const ids = {
    business: `${siteUrl}/#business`,
    person: `${siteUrl}/#person`,
    website: `${siteUrl}/#website`,
  };

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": ids.business,
        name: business.name,
        description: meta.description,
        url: pageUrl,
        image: `${siteUrl}${ogImagePath(locale)}`,
        email: contact.email,
        telephone: contact.phoneHref,
        address: {
          "@type": "PostalAddress",
          streetAddress: `${contact.address.place}, ${contact.address.street}`,
          postalCode: contact.address.postalCode,
          addressLocality: contact.address.city,
          addressRegion: business.region,
          addressCountry: business.country,
        },
        hasMap: contact.address.mapsUrl,
        areaServed: business.areaServed.map((name) => ({ "@type": "Place", name })),
        founder: { "@id": ids.person },
      },
      {
        "@type": "Person",
        "@id": ids.person,
        name: business.name,
        jobTitle,
        url: siteUrl,
        email: contact.email,
        sameAs: [contact.linkedin],
        knowsAbout: skillGroups.flatMap((group) => group.core),
        worksFor: { "@id": ids.business },
      },
      {
        "@type": "WebSite",
        "@id": ids.website,
        url: siteUrl,
        name: business.name,
        inLanguage: locales,
        publisher: { "@id": ids.person },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // Escapes "<" so no string in the data can close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
};
