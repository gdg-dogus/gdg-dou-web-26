import {
  CodeXml,
  Compass,
  Gamepad2,
  Handshake,
  type LucideIcon,
  Megaphone,
  Smartphone,
  UsersRound,
} from "lucide-react";
import { accents } from "@/components/accents";
import type { ShapeKind } from "@/components/shapes";

/** Avatarın içine baş harf sığan şekiller; altı ekipte renk + şekil çifti hiç tekrar etmez. */
const shapes: ShapeKind[] = ["cookie", "clover", "flower", "square", "circle"];

/** Ekibin ne yaptığını anlatan ikon, teams.json'daki `key` ile. Yeni ekipte buraya ekleyin. */
const icons: Record<string, LucideIcon> = {
  lead: Compass,
  org: Handshake,
  mobile: Smartphone,
  web: CodeXml,
  game: Gamepad2,
  social: Megaphone,
};

/** Bir ekibin sayfadaki kimliği: Google rengi, Material şekli ve ikonu. Sıra teams.json'dan gelir. */
export function teamLook(index: number, key: string) {
  return {
    accent: accents[index % accents.length],
    shape: shapes[index % shapes.length],
    Icon: icons[key] ?? UsersRound,
  };
}

export type TeamLook = ReturnType<typeof teamLook>;
