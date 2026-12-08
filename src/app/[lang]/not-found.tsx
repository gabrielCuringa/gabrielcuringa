import { PrimaryButton } from "@/common/components/PrimaryButton";
import { getDictionary } from "@/i18n/get-dictionary";

const NotFound = async () => {
  const dict = await getDictionary();
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 px-6 py-24 text-center">
      <p className="font-heading text-sm font-semibold text-muted-foreground">404</p>
      <h1 className="font-heading text-4xl font-semibold tracking-heading text-ink">{dict.notFound.title}</h1>
      <PrimaryButton href="/" icon={null}>
        {dict.notFound.back}
      </PrimaryButton>
    </main>
  );
};

export default NotFound;
