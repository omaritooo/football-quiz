import { useState } from "react";
import { useCareerPath } from "@/hooks/useCareerPath";
import { PlayerSearchInput } from "@/components/WhoAreYa/PlayerSearchInput";
import { getClubName, getClubLogo } from "@/constants/logos";
import { players } from "@/constants/players";
import type { Player, ClubHistory } from "@/types/who-are-ya";
import { Button } from "@/components/ui/button";
import { SkipForward, HelpCircle } from "lucide-react";

interface TimelineItemProps {
  club: ClubHistory;
  isLast: boolean;
  isRevealed: boolean;
}

const TimelineItem = ({ club, isLast, isRevealed }: TimelineItemProps) => {
  return (
    <div className="flex gap-4">
      <div className="flex flex-col items-center">
        <div
          className={`w-16 h-16 rounded-full flex items-center justify-center border-2 transition-colors ${
            isRevealed ? "border-primary bg-card" : "border-border bg-muted/30"
          }`}
        >
          {isRevealed ? (
            <img
              src={getClubLogo(club.clubId)}
              alt={getClubName(club.clubId)}
              className="w-10 h-10 object-contain"
            />
          ) : (
            <HelpCircle className="w-8 h-8 text-muted-foreground/50" />
          )}
        </div>
        {!isLast && (
          <div
            className={`w-0.5 h-12 transition-colors ${isRevealed ? "bg-primary" : "bg-border"}`}
          />
        )}
      </div>

      {/* Content */}
      <div className="pt-2">
        <h3
          className={`text-xl font-bold transition-colors ${isRevealed ? "text-foreground" : "text-muted-foreground/50"}`}
        >
          {isRevealed ? getClubName(club.clubId) : "???"}
        </h3>
        <p
          className={`text-lg transition-colors ${isRevealed ? "text-muted-foreground" : "text-muted-foreground/30"}`}
        >
          {isRevealed ? `${club.from} — ${club.to}` : "???? — ????"}
        </p>
      </div>
    </div>
  );
};

export const Board = () => {
  const randomAnswer = () => {
    const randomIdx = Math.floor(Math.random() * players.length);
    return players[randomIdx];
  };

  const [answer] = useState<Player>(() => randomAnswer());
  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null);
  const { state, revealedClubs, makeGuess, skip } = useCareerPath(answer);

  // Sort clubs from earliest to latest
  const sortedClubs = [...answer.clubs].sort((a, b) => a.from - b.from);

  const handleSelectPlayer = (player: Player) => {
    setSelectedPlayer(player);
  };

  const handleGuess = () => {
    if (selectedPlayer) {
      makeGuess(selectedPlayer);
      setSelectedPlayer(null);
    }
  };

  return (
    <div className="flex flex-col gap-6 max-w-md mx-auto">
      {/* Timeline */}
      <div className="flex flex-col">
        {sortedClubs.map((club, index) => (
          <TimelineItem
            key={`${club.clubId}-${club.from}`}
            club={club}
            isLast={index === sortedClubs.length - 1}
            isRevealed={state.isWon || index < revealedClubs.length}
          />
        ))}
      </div>

      {/* Game status */}
      {state.isComplete && (
        <div
          className={`text-center p-4 rounded-xl ${
            state.isWon
              ? "bg-game-correct/20 text-game-correct"
              : "bg-destructive/20 text-destructive"
          }`}
        >
          {state.isWon ? (
            <p className="font-bold">Correct! It was {answer.name}!</p>
          ) : (
            <p className="font-bold">Game Over! It was {answer.name}</p>
          )}
        </div>
      )}

      {/* Input and skip controls */}
      {!state.isComplete && (
        <div className="flex flex-col gap-3">
          <PlayerSearchInput
            onSelectPlayer={handleSelectPlayer}
            selectedPlayer={selectedPlayer}
          />
          <Button
            onClick={handleGuess}
            disabled={!selectedPlayer}
            className="w-full h-12 text-base font-semibold"
            size="lg"
          >
            Guess Player
          </Button>
          <Button variant="outline" onClick={skip} className="w-full gap-2">
            <SkipForward className="size-4" />
            Skip (Reveal next club)
          </Button>
          <p className="text-muted-foreground text-center text-sm">
            {revealedClubs.length} of {answer.clubs.length} clubs revealed •{" "}
            {state.guesses.length} guesses
          </p>
        </div>
      )}
    </div>
  );
};
