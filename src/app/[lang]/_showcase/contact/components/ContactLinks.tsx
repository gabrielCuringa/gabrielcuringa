import { Mail, MapPin, Phone } from "lucide-react";
import { contact } from "@/content/shared";

/** LinkedIn's mark, drawn in lucide's outline style: lucide no longer ships brand icons. */
const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const linkClass =
  "flex items-center gap-3 text-lg font-semibold text-white underline-offset-4 hover:underline md:flex-row-reverse md:text-2xl";

export const ContactLinks = ({ newTabLabel }: { newTabLabel: string }) => {
  return (
    <ul className="flex flex-col gap-4 md:items-end">
      <li>
        <a href={`mailto:${contact.email}`} className={linkClass}>
          <Mail className="size-5 text-on-dark-muted" aria-hidden />
          {contact.email}
        </a>
      </li>
      <li>
        <a href={`tel:${contact.phoneHref}`} className={linkClass}>
          <Phone className="size-5 text-on-dark-muted" aria-hidden />
          {contact.phone}
        </a>
      </li>
      <li>
        <a href={contact.linkedin} className={linkClass}>
          <LinkedinIcon className="size-5 text-on-dark-muted" />
          {contact.linkedinLabel}
        </a>
      </li>
      <li>
        {/* Quieter than the three ways to reach out: where to meet, not how to write. */}
        <a
          href={contact.address.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-start gap-3 text-white underline-offset-4 hover:underline md:flex-row-reverse"
        >
          <MapPin className="mt-0.5 size-5 shrink-0 text-on-dark-muted" aria-hidden />
          <address className="flex flex-col gap-1 not-italic md:items-end md:text-right">
            <span className="text-base font-semibold md:text-lg">{contact.address.place}</span>
            <span className="text-base text-on-dark-muted">
              {contact.address.street}, {contact.address.postalCode} {contact.address.city}
            </span>
          </address>
          <span className="sr-only">{newTabLabel}</span>
        </a>
      </li>
    </ul>
  );
};
