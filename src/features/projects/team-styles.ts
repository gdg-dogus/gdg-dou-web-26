/** Ekibin proje kartının zemini, `teams.json` anahtarıyla. Yeni ekipte buraya ekleyin. */
const grounds: Record<string, string> = {
  lead: "bg-g-blue/10",
  org: "bg-g-yellow/10",
  mobile: "bg-g-green/10",
  web: "bg-g-blue/10",
  game: "bg-g-red/10",
  social: "bg-g-green/10",
};

export function teamGround(key: string) {
  return grounds[key] ?? "bg-muted";
}
