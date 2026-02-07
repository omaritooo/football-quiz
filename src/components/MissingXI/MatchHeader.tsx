import type { Match } from "@/types/missing-xi";

interface MatchHeaderProps {
  match: Match;
  progress: { completed: number; correct: number; total: number };
}

export const MatchHeader = ({ match, progress }: MatchHeaderProps) => {
  const displayedTeam =
    match.teamDisplayed === "home" ? match.homeTeam : match.awayTeam;

  return (
    <div className="text-center space-y-2">
      {/* Competition */}
      <div className="text-xs text-muted-foreground uppercase tracking-wider font-medium">
        {match.competition}
      </div>

      {/* Season */}
      <div className="text-sm text-primary font-semibold">{match.season}</div>

      {/* Teams and Score */}
      <div className="flex items-center justify-center gap-4">
        <div
          className={`text-sm font-medium ${match.teamDisplayed === "home" ? "text-primary font-bold" : "text-foreground"}`}
        >
          {match.homeTeam}
        </div>
        <div className="flex items-center gap-2 text-xl font-bold">
          <span>{match.homeScore}</span>
          <span className="text-muted-foreground">-</span>
          <span>{match.awayScore}</span>
        </div>
        <div
          className={`text-sm font-medium ${match.teamDisplayed === "away" ? "text-primary font-bold" : "text-foreground"}`}
        >
          {match.awayTeam}
        </div>
      </div>

      {/* Date */}
      <div className="text-xs text-muted-foreground">
        {new Date(match.date).toLocaleDateString("en-GB", {
          day: "numeric",
          month: "short",
          year: "numeric",
        })}
      </div>

      {/* Team displayed indicator */}
      <div className="text-xs text-primary/80 font-medium">
        {displayedTeam}&apos;s XI
      </div>

      {/* Progress */}
      <div className="flex items-center justify-center gap-4 pt-2 text-sm">
        <span className="text-game-correct font-medium">
          {progress.correct}/{progress.total} correct
        </span>
        <span className="text-muted-foreground">
          {progress.completed}/{progress.total} guessed
        </span>
      </div>
    </div>
  );
};
