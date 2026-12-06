import { getTeams } from "@/features/team/data";
import type { Locale } from "@/i18n/routing";
import { readJsonDir } from "@/lib/content";
import { type LocalizedString, localize } from "@/lib/localized";
import { type Project, type ProjectPlatform, projectSchema } from "./schema";

export type ProjectItem = Project & { teamName: LocalizedString };

/** Bileşenlere gönderilen, tek dile çevrilmiş sade proje nesnesi. */
export type ProjectView = {
  slug: string;
  title: string;
  teamKey: string;
  team: string;
  year: number;
  summary: string;
  cover: string;
  platforms: ProjectPlatform[];
  tools: string[];
  credits: string[];
  links: Project["links"];
};

export type TeamProjectsSection = {
  key: string;
  name: string;
  description: string;
  projects: ProjectView[];
};

/** Projeler, en yeniden eskiye; aynı yıl içinde ada göre. */
export function getProjects(): ProjectItem[] {
  const teams = new Map(getTeams().map((t) => [t.key, t.name]));

  return readJsonDir("projects", projectSchema)
    .map((p) => {
      const teamName = teams.get(p.team);
      if (!teamName) {
        throw new Error(`"${p.title}" bilinmeyen bir ekipte: "${p.team}". teams.json'a bakın.`);
      }
      return { ...p, teamName };
    })
    .sort((a, b) => b.year - a.year || a.title.localeCompare(b.title));
}

export function toProjectView(p: ProjectItem, locale: Locale): ProjectView {
  return {
    slug: p.slug,
    title: p.title,
    teamKey: p.team,
    team: localize(p.teamName, locale),
    year: p.year,
    summary: localize(p.summary, locale),
    cover: p.cover,
    platforms: p.platforms,
    tools: p.tools,
    credits: p.credits,
    links: p.links,
  };
}

/**
 * Projeler sayfasında gösterilen ekipler. Şimdilik yalnızca oyun ekibinin projesi var;
 * bir ekip proje eklediğinde satırının yorumunu kaldırın.
 */
const VISIBLE_TEAM_KEYS: readonly string[] = [
  // "lead",
  // "org",
  // "mobile",
  // "web",
  "game",
  // "social",
];

/** Görünür ekipleri `teams.json` sırasıyla ve her ekibe ait projelerle döner. */
export function getProjectSections(locale: Locale): TeamProjectsSection[] {
  const teams = getTeams().filter((team) => VISIBLE_TEAM_KEYS.includes(team.key));
  const projects = getProjects().map((p) => toProjectView(p, locale));

  const byTeam = new Map<string, ProjectView[]>();
  for (const project of projects) {
    const list = byTeam.get(project.teamKey) ?? [];
    list.push(project);
    byTeam.set(project.teamKey, list);
  }

  return teams.map((team) => ({
    key: team.key,
    name: localize(team.name, locale),
    description: localize(team.description, locale),
    projects: byTeam.get(team.key) ?? [],
  }));
}
