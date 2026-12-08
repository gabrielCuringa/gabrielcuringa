import { clients } from "@/content/shared";
import { cn } from "cn";

export const ClientsBand = ({
  label,
  className,
}: {
  label: string;
  className?: string;
}) => {
  return (
    <div
      className={cn("mx-auto w-full max-w-7xl px-5 pb-9 md:px-8", className)}
    >
      <div className="flex flex-col gap-4 border-t border-border pt-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
        <p className="shrink-0 text-sm text-muted-foreground">{label}</p>
        <ul className="flex flex-wrap items-center gap-x-11 gap-y-2 font-heading text-2xl font-bold tracking-heading text-muted-foreground/80">
          {clients.map((client) => (
            <li key={client}>{client}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};
