import {
  CalendarDays,
  FolderGit2,
  Gamepad2,
  Globe,
  type LucideIcon,
  Palette,
  Smartphone,
  Users,
} from "lucide-react";

export type TeamStyle = {
  soft: string;
  text: string;
  hoverBorder: string;
  hoverPill: string;
  icon: LucideIcon;
};

const blueStyle: Omit<TeamStyle, "icon"> = {
  soft: "bg-g-blue/10",
  text: "text-g-blue-ink",
  hoverBorder: "hover:border-g-blue/50",
  hoverPill: "hover:border-g-blue hover:text-g-blue-ink",
};

const yellowStyle: Omit<TeamStyle, "icon"> = {
  soft: "bg-g-yellow/10",
  text: "text-g-yellow-ink",
  hoverBorder: "hover:border-g-yellow/50",
  hoverPill: "hover:border-g-yellow hover:text-g-yellow-ink",
};

const greenStyle: Omit<TeamStyle, "icon"> = {
  soft: "bg-g-green/10",
  text: "text-g-green-ink",
  hoverBorder: "hover:border-g-green/50",
  hoverPill: "hover:border-g-green hover:text-g-green-ink",
};

const redStyle: Omit<TeamStyle, "icon"> = {
  soft: "bg-g-red/10",
  text: "text-g-red-ink",
  hoverBorder: "hover:border-g-red/50",
  hoverPill: "hover:border-g-red hover:text-g-red-ink",
};

const fallbackStyles = [blueStyle, redStyle, yellowStyle, greenStyle] as const;

const teamStylesByKey: Record<string, TeamStyle> = {
  lead: { ...blueStyle, icon: Users },
  org: { ...yellowStyle, icon: CalendarDays },
  mobile: { ...greenStyle, icon: Smartphone },
  web: { ...blueStyle, icon: Globe },
  game: { ...redStyle, icon: Gamepad2 },
  social: { ...greenStyle, icon: Palette },
};

/** `teams.json` anahtarına göre ekip ikonu ve Google renk tonlarını döner. */
export function getTeamStyle(teamKey: string, index = 0): TeamStyle {
  return (
    teamStylesByKey[teamKey] ?? {
      ...fallbackStyles[index % fallbackStyles.length],
      icon: FolderGit2,
    }
  );
}
