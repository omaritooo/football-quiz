import type { Match, PlayerGuessState } from "@/types/missing-xi";
import { PlayerSlot } from "./PlayerSlot";
import { getFormationRows } from "@/constants/formations";
import { cn } from "@/lib/utils";

interface TacticBoardProps {
  match: Match;
  playerStates: Map<string, PlayerGuessState>;
  onSelectPlayer: (playerId: string) => void;
  isGivenUp: boolean;
}

export const TacticBoard = ({
  match,
  playerStates,
  onSelectPlayer,
  isGivenUp,
}: TacticBoardProps) => {
  const formationRows = getFormationRows(match.formation);

  const playersByPosition = new Map<string, (typeof match.players)[0]>();
  for (const player of match.players) {
    const key = `${player.position.row}-${player.position.col}`;
    playersByPosition.set(key, player);
  }

  return (
    <div
      className={cn(
        "relative w-full max-w-md mx-auto aspect-[3/4] rounded-xl overflow-hidden",
        "border border-border shadow-lg",
      )}
      style={{
        background: `linear-gradient(to bottom, #2d8a4e, #1e6b3a)`,
      }}
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-0 right-0 top-1/2 h-[2px] bg-white/30" />

        <div className="absolute left-1/2 top-1/2 w-24 h-24 -translate-x-1/2 -translate-y-1/2 border-2 border-white/30 rounded-full" />

        <div className="absolute left-1/2 top-1/2 w-3 h-3 -translate-x-1/2 -translate-y-1/2 bg-white/30 rounded-full" />

        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-44 h-20 border-2 border-t-0 border-white/30 rounded-b-sm" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-10 border-2 border-t-0 border-white/30 rounded-b-sm" />

        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-44 h-20 border-2 border-b-0 border-white/30 rounded-t-sm" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-24 h-10 border-2 border-b-0 border-white/30 rounded-t-sm" />
      </div>

      <div className="absolute inset-4 flex flex-col-reverse justify-between">
        {formationRows.map((row, rowIndex) => (
          <div key={rowIndex} className="flex justify-around items-center">
            {row.map((positionInfo) => {
              const key = `${positionInfo.position.row}-${positionInfo.position.col}`;
              const player = playersByPosition.get(key);

              if (!player) return null;

              const guessState = playerStates.get(player.id);
              if (!guessState) return null;

              return (
                <PlayerSlot
                  key={player.id}
                  player={player}
                  guessState={guessState}
                  onClick={() => onSelectPlayer(player.id)}
                  isRevealed={isGivenUp}
                />
              );
            })}
          </div>
        ))}
      </div>

      <div className="absolute top-3 right-3 bg-black/40 text-white px-3 py-1.5 rounded-full text-xs font-medium">
        {match.formation}
      </div>
    </div>
  );
};
