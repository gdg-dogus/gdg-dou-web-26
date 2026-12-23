import Image from "next/image";
import { Shape, type ShapeKind } from "@/components/shapes";
import { asset, cn } from "@/lib/utils";
import type { OfferView } from "../data";

/** Başlıkta görünen teklifler; logosu tek başına tanınan, kareye yakın olanlar. */
const spots: { id: string; shape: ShapeKind; fill: string; className: string }[] = [
  { id: "github", shape: "cookie", fill: "fill-g-blue/15", className: "top-0 left-[4%] w-[46%]" },
  {
    id: "figma",
    shape: "square",
    fill: "fill-g-red/15",
    className: "top-[8%] right-[2%] w-[38%] rotate-6",
  },
  {
    id: "google-ai-plus",
    shape: "flower",
    fill: "fill-g-yellow/20",
    className: "bottom-[4%] left-0 w-[42%]",
  },
  {
    id: "spotify",
    shape: "clover",
    fill: "fill-g-green/15",
    className: "right-[6%] bottom-0 w-[48%]",
  },
];

/** Teklifler sayfasının başlığındaki logolar. Dekoratif: hepsi aşağıdaki listede adıyla var. */
export function OfferLogos({ offers, className }: { offers: OfferView[]; className?: string }) {
  return (
    <div aria-hidden className={cn("relative aspect-square", className)}>
      {spots.map((spot) => {
        const offer = offers.find((o) => o.id === spot.id);
        if (!offer) return null;
        const logo = "absolute inset-0 m-auto size-[36%] object-contain";
        return (
          <div key={spot.id} className={cn("absolute aspect-square", spot.className)}>
            <Shape kind={spot.shape} className={cn("size-full", spot.fill)} />
            <Image
              src={asset(offer.logo)}
              alt=""
              width={64}
              height={64}
              className={cn(logo, offer.logoDark && "dark:hidden")}
            />
            {offer.logoDark ? (
              <Image
                src={asset(offer.logoDark)}
                alt=""
                width={64}
                height={64}
                className={cn(logo, "hidden dark:block")}
              />
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
