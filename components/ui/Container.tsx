import { cn } from "@/lib/cn";

export function Container({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        // iPhone 14 mobile grid: margin 16 px; desktop keeps wider side fields
        "mx-auto w-[min(1300px,calc(100%-32px))] md:w-[min(1300px,calc(100%-64px))]",
        className,
      )}
    >
      {children}
    </div>
  );
}
