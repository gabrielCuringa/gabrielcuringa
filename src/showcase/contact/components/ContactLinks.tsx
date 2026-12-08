import { Mail, Phone } from "lucide-react";
import { contact } from "@/content/shared";

const linkClass =
  "flex items-center gap-3 text-lg font-semibold text-white underline-offset-4 hover:underline md:flex-row-reverse md:text-2xl";

export const ContactLinks = () => {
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
    </ul>
  );
};
