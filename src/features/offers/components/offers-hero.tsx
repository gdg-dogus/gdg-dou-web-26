import { useTranslations } from "next-intl";
export function OffersHero() {
  const t = useTranslations("offers");

  return (
    <header className="relative isolate grid items-center gap-8 overflow-hidden pt-10 pb-12 sm:pt-16 md:grid-cols-[1fr_minmax(0,20rem)] md:gap-12">
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-35 [background-image:radial-gradient(#ffffff38_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(180deg,transparent,#000_20%,#000_75%,transparent)]" />
      <div>
        <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-g-yellow/40 bg-g-yellow/10 px-3 py-1.5 font-medium text-[#fbbc04] text-sm">
          <span aria-hidden className="size-2 rounded-full bg-g-green" />
          {t("eyebrow")}
        </p>
        <h1 className="text-display leading-[.98] tracking-[-.07em]">
          <span className="block text-[#4285f4]">{t("heroTitleStart")}</span>
          <span className="block">
            <span className="text-[#34a853]">{t("heroTitleEnd").split(" ")[0]}</span>{" "}
            <span className="text-[#ea4335]">{t("heroTitleEnd").split(" ").slice(1).join(" ")}</span>
          </span>
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          <strong className="text-[#fbbc04]">{t("heroIntroLead")}</strong>
          <br />
          {t("heroIntroRest")}
        </p>
      </div>
      <aside className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#0b1018] p-6 shadow-xl">
        <div className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,#ea4335_0_25%,#4285f4_25%_50%,#34a853_50%_75%,#fbbc04_75%_100%)]" />
        <strong className="flex flex-wrap gap-x-1 text-lg">
          {t("heroNoteTitle").split(" ").map((word, index) => (
            <span key={`${word}-${index}`} style={{ color: ["#4285f4", "#ea4335", "#fbbc04", "#34a853"][index % 4] }}>
              {word}
            </span>
          ))}
        </strong>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t("heroNoteBody")}</p>
        <span className="mt-4 block text-xs font-semibold uppercase tracking-[.12em] text-[#34a853]">
          {t("heroNoteFooter")} ↗
        </span>
      </aside>
    </header>
  );
}
