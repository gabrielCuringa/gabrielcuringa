import { IconChip } from "@/common/components/Brand";
import { Reveal } from "@/common/components/Reveal";
import type { Dictionary } from "@/i18n/types";
import { ContactLinks } from "./components/ContactLinks";

export const ContactSection = ({
  contact,
}: {
  contact: Dictionary["contact"];
}) => {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="screen-section flex flex-col"
    >
      <div className="flex flex-1 flex-col bg-surface-dark [--ring:var(--background)]">
        <Reveal className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-5 pt-14 pb-8 md:px-8 md:pt-20">
          <div className="flex flex-1 flex-col justify-center gap-10 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-col gap-6">
              <IconChip />
              <div className="flex flex-col gap-3">
                <h2
                  id="contact-title"
                  className="max-w-xl font-heading font-semibold tracking-heading text-balance text-white"
                >
                  {contact.title}
                </h2>
                <p className="text-lg text-on-dark-muted">{contact.lead}</p>
              </div>
            </div>
            <ContactLinks newTabLabel={contact.newTab} />
          </div>
          <p className="mt-14 border-t border-white/10 pt-6 text-sm text-on-dark-muted">
            {contact.footer}
          </p>
        </Reveal>
      </div>
    </section>
  );
};
