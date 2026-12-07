import { IconChip } from "@/common/components/Brand";
import { Reveal } from "@/common/components/Reveal";
import type { Dictionary } from "@/content/types";
import { ContactLinks } from "./components/ContactLinks";

export function ContactSection({ contact }: { contact: Dictionary["contact"] }) {
  return (
    <section id="contact" aria-labelledby="contact-title" className="screen-section flex flex-col pt-8">
      <div className="flex flex-1 flex-col rounded-t-[40px] bg-surface-dark">
        <Reveal className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 pt-14 pb-8 md:px-10 md:pt-20">
          <div className="flex flex-1 flex-col justify-center gap-10 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-col gap-6">
              <IconChip />
              <div className="flex flex-col gap-3">
                <h2
                  id="contact-title"
                  className="max-w-xl font-heading text-4xl font-semibold tracking-[-0.02em] text-balance text-white md:text-6xl"
                >
                  {contact.title}
                </h2>
                <p className="text-lg text-on-dark-muted">{contact.lead}</p>
              </div>
            </div>
            <ContactLinks />
          </div>
          <p className="mt-14 border-t border-white/10 pt-6 text-sm text-on-dark-muted">{contact.footer}</p>
        </Reveal>
      </div>
    </section>
  );
}
