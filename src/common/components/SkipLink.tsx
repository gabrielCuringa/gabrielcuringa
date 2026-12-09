import { LocaleLink } from "@/i18n/LocaleLink";

/** First stop of the keyboard: jumps past the header to `<main id="contenu">`. Hidden until focused. */
export const SkipLink = ({ label }: { label: string }) => {
  return (
    <LocaleLink
      href="#contenu"
      className="fixed top-3 left-3 z-60 -translate-y-[calc(100%+1rem)] rounded-md rounded-bl-none bg-ink px-4 py-2.5 text-sm font-semibold text-white transition-transform duration-200 ease-out focus:translate-y-0 motion-reduce:transition-none"
    >
      <span className="cap-center">{label}</span>
    </LocaleLink>
  );
};
