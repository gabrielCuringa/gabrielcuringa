import { buttonVariants } from "@/common/components/ui/button";
import { localePath } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import { cn } from "@/lib/utils";

export default async function NotFound() {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 px-6 py-24 text-center">
      <p className="font-heading text-sm font-semibold text-muted-foreground">404</p>
      <h1 className="font-heading text-4xl font-semibold tracking-[-0.02em] text-ink">{dict.notFound.title}</h1>
      <a href={localePath(locale)} className={cn(buttonVariants({ size: "lg" }), "h-11 rounded-[14px] rounded-bl-none px-5")}>
        {dict.notFound.back}
      </a>
    </main>
  );
}
