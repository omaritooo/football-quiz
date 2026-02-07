import { useWhoAreYa } from "@/hooks/useWhoAreYa";
import { useState, useMemo } from "react";
import { PlayerSearchInput } from "./PlayerSearchInput";
import type { Player } from "@/types/who-are-ya";
import { GuessRow } from "./GuessRow";
import { players } from "@/constants/players";
import { EyeOff, Trophy, XCircle, RotateCcw } from "lucide-react";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "motion/react";

const COLUMN_HEADERS = ["NAT", "LEA", "CLU", "POS", "AGE"];

export const Board = () => {
  const randomAnswer = () => {
    const randomIdx = Math.floor(Math.random() * players.length);
    return players[randomIdx];
  };

  const [answer, setAnswer] = useState<Player>(() => randomAnswer());
  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null);
  const [gameKey, setGameKey] = useState(0);

  const { makeGuess, state, allFeedback, reset } = useWhoAreYa({
    answer,
  });

  const handleSelectPlayer = (player: Player) => {
    setSelectedPlayer(player);
  };

  const handleGuess = () => {
    if (selectedPlayer) {
      makeGuess(selectedPlayer);
      setSelectedPlayer(null);
    }
  };

  const handlePlayAgain = () => {
    const newAnswer = randomAnswer();
    setAnswer(newAnswer);
    setSelectedPlayer(null);
    reset(newAnswer);
    setGameKey((k) => k + 1);
  };

  const guessedPlayers = useMemo(() => {
    return state.guesses;
  }, [state.guesses]);

  const emptySlots = state.maxGuesses - state.guesses.length;

  const hint = useMemo(() => {
    const league = answer.clubs[0]?.league;
    if (league) {
      return `Hint: Plays in the ${league}`;
    }
    return "Guess the mystery player!";
  }, [answer]);

  return (
    <div key={gameKey} className="flex flex-col w-full max-w-md mx-auto">
      <div
        className={cn(
          "relative rounded-2xl overflow-hidden mb-6 bg-card transition-all duration-500",
          state.isWon && "ring-4 ring-game-correct/50",
          state.isComplete && !state.isWon && "ring-4 ring-destructive/50",
        )}
      >
        <div className="aspect-[4/3] relative">
          <div
            className={cn(
              "absolute inset-0 bg-cover bg-center transition-all duration-700",
              state.isComplete ? "" : "blur-xl scale-110",
            )}
            style={{
              backgroundImage: `url(${answer.image})`,
              backgroundColor: "var(--game-cell)",
            }}
          />
          <div
            className={cn(
              "absolute inset-0 transition-all duration-500",
              state.isWon
                ? "bg-gradient-to-t from-game-correct/80 via-game-correct/20 to-transparent"
                : state.isComplete
                  ? "bg-gradient-to-t from-destructive/80 via-destructive/20 to-transparent"
                  : "bg-gradient-to-t from-black/70 to-black/20",
            )}
          />

          {!state.isComplete && (
            <div className="absolute inset-0 flex items-center justify-center">
              <EyeOff className="w-16 h-16 text-white/40" />
            </div>
          )}

          <AnimatePresence>
            {state.isComplete && (
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", duration: 0.6, delay: 0.2 }}
                className="absolute top-4 right-4"
              >
                {state.isWon ? (
                  <div className="bg-game-correct text-white p-2 rounded-full shadow-lg">
                    <Trophy className="w-6 h-6" />
                  </div>
                ) : (
                  <div className="bg-destructive text-white p-2 rounded-full shadow-lg">
                    <XCircle className="w-6 h-6" />
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bottom content */}
          <div className="absolute bottom-0 left-0 right-0 p-4">
            {state.isComplete ? (
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.3 }}
                className="text-center"
              >
                <p className="text-white/80 text-sm font-medium mb-1">
                  {state.isWon ? "Correct!" : "The answer was"}
                </p>
                <h2 className="text-white text-2xl font-bold mb-2">
                  {answer.name}
                </h2>
                <div className="flex items-center justify-center gap-4 text-white/70 text-sm">
                  <span>{answer.position}</span>
                  <span>·</span>
                  <span>Age {answer.age}</span>
                  <span>·</span>
                  <span>
                    {state.guesses.length}{" "}
                    {state.guesses.length === 1 ? "guess" : "guesses"}
                  </span>
                </div>
              </motion.div>
            ) : (
              <p className="text-white/90 font-medium text-sm text-center">
                {hint}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Column Headers */}
      {!state.isComplete && (
        <div className="flex items-center gap-2 mb-3 px-1">
          <div className="w-10 h-10 shrink-0" />
          <div className="flex-1 min-w-0" />
          {COLUMN_HEADERS.map((header) => (
            <div
              key={header}
              className="w-14 text-center text-xs font-semibold text-muted-foreground uppercase tracking-wide"
            >
              {header}
            </div>
          ))}
        </div>
      )}

      {/* Guess Rows */}
      <div className="flex flex-col gap-3 mb-4">
        {allFeedback.map((guessFeedback, i) => (
          <GuessRow
            key={i}
            player={guessedPlayers[i]}
            feedback={guessFeedback}
          />
        ))}

        {/* Empty Slots */}
        {!state.isComplete &&
          Array.from({ length: emptySlots }).map((_, i) => (
            <div key={`empty-${i}`} className="flex items-center gap-2 px-1">
              <div className="w-10 h-10 rounded-full border-2 border-dashed border-border shrink-0" />
              <div className="flex-1 min-w-0" />
              {COLUMN_HEADERS.map((header) => (
                <div
                  key={header}
                  className="w-14 h-14 rounded-xl border-2 border-dashed border-border"
                />
              ))}
            </div>
          ))}
      </div>

      {/* Play Again Button */}
      {state.isComplete && (
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.5 }}
        >
          <Button
            onClick={handlePlayAgain}
            className="w-full h-12 text-base font-semibold gap-2"
            size="lg"
          >
            <RotateCcw className="w-5 h-5" />
            Play Again
          </Button>
        </motion.div>
      )}

      {/* Search Input */}
      {!state.isComplete && (
        <div className="flex flex-col gap-3 mt-auto">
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
        </div>
      )}
    </div>
  );
};
