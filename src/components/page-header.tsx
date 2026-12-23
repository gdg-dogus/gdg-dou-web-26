/**
 * Sade sayfa başlığı: solda başlık, geniş ekranda sağda tanıtım cümlesi. Asıl görseli içeriği olan
 * sayfalar (projeler, blog, ekip) bunu kullanır.
 */
export function PageHeader({ title, intro }: { title: string; intro?: string }) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-x-12 gap-y-5 pt-10 pb-10 sm:pt-16">
      <h1 className="text-display">{title}</h1>
      {intro ? (
        <p className="w-full max-w-md text-lg text-muted-foreground md:pb-3">{intro}</p>
      ) : null}
    </header>
  );
}
