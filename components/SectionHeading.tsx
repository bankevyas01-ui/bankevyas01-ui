import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  titleSuffix?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  titlePrefix,
  titleHighlight,
  titleSuffix,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-2.5",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className
      )}
    >
      <div className="inline-flex items-center gap-2.5">
        <span className="h-0.5 w-6 rounded-full bg-primary" aria-hidden="true" />
        <span className="text-xs font-bold uppercase tracking-[0.16em] text-amber-700">
          {eyebrow}
        </span>
      </div>
      <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
        {titlePrefix}{" "}
        <span className="text-amber-700">{titleHighlight}</span>
        {titleSuffix ? ` ${titleSuffix}` : null}
      </h2>
    </div>
  );
}
