import type { MatchPlayer, PlayerGuessState } from "@/types/missing-xi";
import { cn } from "@/lib/utils";
import { createDottedName, normalizeName } from "@/utils/missing-xi";

interface PlayerSlotProps {
  player: MatchPlayer;
  guessState: PlayerGuessState;
  onClick: () => void;
  isRevealed: boolean;
}

export const PlayerSlot = ({
  player,
  guessState,
  onClick,
  isRevealed,
}: PlayerSlotProps) => {
  const isComplete = guessState.isComplete || isRevealed;
  const isCorrect = guessState.isCorrect;
  const showName = isComplete;

  const displayName = showName
    ? normalizeName(player.name)
    : createDottedName(player.name);

  return (
    <button
      onClick={onClick}
      disabled={isComplete}
      className={cn(
        "relative flex flex-col items-center gap-1.5 p-1.5 rounded-lg transition-all",
        "focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
        !isComplete && "hover:scale-105 cursor-pointer",
      )}
    >
      <div
        className={cn(
          "w-11 h-11 rounded-full flex items-center justify-center font-bold text-sm shadow-md transition-colors",
          isComplete
            ? isCorrect
              ? "bg-game-correct text-white"
              : "bg-destructive text-white"
            : "bg-white text-gray-800 hover:bg-white/90",
        )}
      >
        {player.jerseyNumber}
      </div>

      <div
        className={cn(
          "text-center px-2 py-1 rounded-md min-w-[65px] transition-colors",
          isComplete
            ? isCorrect
              ? "bg-game-correct/90 text-white"
              : "bg-destructive/90 text-white"
            : "bg-white/90 text-gray-800",
        )}
      >
        <span className="block text-[10px] font-medium tracking-wide leading-tight">
          {displayName}
        </span>
      </div>

      {!isComplete && guessState.guessCount > 0 && (
        <div className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-bold shadow">
          {guessState.guessCount}
        </div>
      )}
    </button>
  );
};
