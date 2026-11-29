import { cn } from "@/lib/utils";

/** Liste sayfalarındaki kategori filtresi düğmesi (etkinlikler, teklifler). */
export function FilterChip({
  active,
  activeClassName = "border-foreground bg-foreground text-background",
  onClick,
  children,
}: {
  active: boolean;
  /** Seçiliyken kullanılacak renkler; kategori çiplerinde kategori rengi */
  activeClassName?: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "inline-flex h-9 items-center gap-2 rounded-full border px-3.5 text-sm outline-none transition-all focus-visible:ring-[3px] focus-visible:ring-ring/50 active:scale-95",
        active ? cn("border-2 font-medium", activeClassName) : "bg-card hover:bg-muted",
      )}
    >
      {children}
    </button>
  );
}
