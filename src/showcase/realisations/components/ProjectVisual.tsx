import { BrowserWindow, PhoneMockup } from "@/common/components/Devices";
import type { ProjectVisual as ProjectVisualData } from "@/content/shared";
import { cn } from "@/lib/utils";

export function ProjectVisual({ visual, alts }: { visual: ProjectVisualData; alts: Record<string, string> }) {
  const { browser, phones } = visual;
  const phoneWidth = browser
    ? phones.length > 1
      ? "w-[22%] max-w-[120px]"
      : "w-[24%] max-w-[130px]"
    : "w-[27%] max-w-[136px]";

  return (
    <div className="flex items-center justify-center gap-[3%] rounded-[24px] rounded-bl-none bg-surface px-[4%] py-8 md:py-12">
      {browser && (
        <BrowserWindow
          {...browser}
          alt={alts[browser.src] ?? ""}
          className={cn(
            "transition-transform duration-500 ease-out group-hover:-translate-y-1",
            phones.length > 1 ? "w-[48%]" : "w-[62%]",
          )}
        />
      )}
      {phones.map((screen, index) => (
        <PhoneMockup
          key={screen.src}
          screen={screen}
          alt={alts[screen.src] ?? ""}
          className={cn(
            phoneWidth,
            "transition-transform duration-500 ease-out group-hover:-translate-y-1.5",
            ["delay-0", "delay-75", "delay-150"][index],
          )}
        />
      ))}
    </div>
  );
}
