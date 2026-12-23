"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Logo } from "@/components/logo";
import { Shape, type ShapeKind } from "@/components/shapes";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { navItems } from "@/config/site";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { MenuPreferences } from "./menu-preferences";

const items = [{ href: "/", key: "home" }, ...navItems] as const;

/** Her sayfanın menüdeki şekli ve rengi. Yeni sayfa eklerken buraya da ekleyin. */
const looks: Record<(typeof items)[number]["key"], { shape: ShapeKind; fill: string }> = {
  home: { shape: "flower", fill: "fill-g-blue" },
  events: { shape: "cookie", fill: "fill-g-red" },
  team: { shape: "clover", fill: "fill-g-green" },
  projects: { shape: "square", fill: "fill-g-yellow" },
  blog: { shape: "circle", fill: "fill-g-blue" },
  offers: { shape: "flower", fill: "fill-g-red" },
  about: { shape: "square", fill: "fill-g-green" },
};

const barClass = "absolute left-1/2 h-0.5 w-5 -translate-x-1/2 rounded-full bg-current";
const toggleClass =
  "relative -mr-2.5 block size-11 rounded-full transition-colors hover:bg-muted active:bg-muted";

/**
 * Telefon ve tablet menüsü. Düğmeden açılan bir daireyle bütün ekrana yayılır; üstteki logo ve düğme
 * header'dakiyle aynı yerde durduğu için header hiç kaybolmamış gibi görünür. Bulunulan sayfanın
 * şekli adının yanında küçük, köşede büyük görünür. Kısa ekranda büyük şekil kalan boşluğa göre küçülür.
 */
export function MobileNav() {
  const t = useTranslations("common.nav");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const active = items.find((item) => isActive(item.href)) ?? items[0];
  const look = looks[active.key];

  // Menü açıkken ekran genişlerse (tableti çevirmek gibi) masaüstü menüsü görünür; bu kapanır.
  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onChange = () => desktop.matches && setOpen(false);
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, [open]);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger aria-label={t("menu")} className={cn(toggleClass, "lg:hidden")}>
        <span aria-hidden className={cn(barClass, "top-[1.125rem]")} />
        <span aria-hidden className={cn(barClass, "bottom-[1.125rem]")} />
      </SheetTrigger>

      {/* Animasyonlardaki "!", Sheet'in hazır kayma animasyonunu ezmek için. */}
      <SheetContent
        side="top"
        showCloseButton={false}
        aria-describedby={undefined}
        className="h-dvh gap-0 overflow-y-auto overflow-x-clip overscroll-contain border-0 shadow-none data-[state=closed]:animate-menu-out! data-[state=open]:animate-menu-in!"
      >
        <SheetTitle className="sr-only">{t("main")}</SheetTitle>

        <div className="mx-auto flex h-16 w-full max-w-6xl shrink-0 items-center justify-between gap-6 px-4 sm:px-6">
          <Logo onClick={close} />
          <SheetClose aria-label={t("close")} className={toggleClass}>
            <span
              aria-hidden
              className={cn(barClass, "top-[calc(50%-1px)] rotate-45 animate-menu-bar-top")}
            />
            <span
              aria-hidden
              className={cn(barClass, "top-[calc(50%-1px)] -rotate-45 animate-menu-bar-bottom")}
            />
          </SheetClose>
        </div>

        <nav
          aria-label={t("main")}
          className="mx-auto w-full max-w-6xl shrink-0 px-4 pt-4 sm:px-6 sm:pt-8 landscape-short:pt-0"
        >
          <ul className="landscape-short:columns-2">
            {items.map((item) => {
              const current = item === active;
              return (
                <li key={item.key} className="break-inside-avoid">
                  <Link
                    href={item.href}
                    onClick={close}
                    aria-current={current ? "page" : undefined}
                    className="group flex min-h-13 items-center gap-4 rounded-xl text-[2.125rem] leading-tight tracking-[-0.025em] [font-variation-settings:'ROND'_100] sm:min-h-16 sm:text-5xl landscape-short:min-h-12 landscape-short:text-[2.125rem]"
                  >
                    <span className="transition-transform duration-300 ease-out group-active:translate-x-2">
                      {t(item.key)}
                    </span>
                    {current ? (
                      <Shape
                        kind={look.shape}
                        className={cn("size-6 shrink-0 rotate-12 sm:size-8", look.fill)}
                      />
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* cqh: bu kutunun, yani listeyle ayarlar arasında kalan boşluğun yüksekliği. */}
        <div aria-hidden className="pointer-events-none relative flex-1 [container-type:size]">
          <div className="absolute right-0 bottom-0 size-[min(92cqh,24rem)] translate-x-1/4 rotate-12">
            <Shape kind={look.shape} className={cn("size-full animate-menu-shape", look.fill)} />
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-6xl shrink-0 px-4 pt-3 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-6">
          <MenuPreferences onNavigate={close} />
        </div>
      </SheetContent>
    </Sheet>
  );
}
