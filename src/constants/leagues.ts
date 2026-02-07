const leagueImages = import.meta.glob<{ default: string }>(
  "@/assets/images/leagues/*.svg",
  { eager: true },
);

const leagueMap: Record<string, string> = {};

for (const path in leagueImages) {
  const filename = path.split("/").pop()?.replace(".svg", "") ?? "";
  leagueMap[filename.toLowerCase()] = leagueImages[path].default;
}

export const getLeagueLogo = (league: string): string | undefined => {
  return leagueMap[league.toLowerCase()];
};

export const availableLeagues = Object.keys(leagueMap);
