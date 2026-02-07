import { useMissingXI } from "@/hooks/useMissingXI";
import { TacticBoard } from "./TacticBoard";
import { MatchHeader } from "./MatchHeader";
import { MatchNavigation } from "./MatchNavigation";
import { WordleModal } from "./WordleModal";
import { Button } from "@/components/ui/button";
import { Flag, RotateCcw } from "lucide-react";

export const Board = () => {
  const {
    state,
    selectPlayer,
    closeModal,
    markPlayerComplete,
    giveUp,
    goToNextMatch,
    goToPrevMatch,
    reset,
    progress,
    totalMatches,
  } = useMissingXI();

  const activePlayer = state.activePlayerId
    ? state.match.players.find((p) => p.id === state.activePlayerId)
    : null;

  return (
    <div className="flex flex-col gap-4 max-w-lg mx-auto">
      {/* Match Navigation */}
      <MatchNavigation
        currentIndex={state.matchIndex}
        totalMatches={totalMatches}
        onPrev={goToPrevMatch}
        onNext={goToNextMatch}
      />

      {/* Match Header */}
      <MatchHeader match={state.match} progress={progress} />

      {/* Tactic Board */}
      <TacticBoard
        match={state.match}
        playerStates={state.playerStates}
        onSelectPlayer={selectPlayer}
        isGivenUp={state.isGivenUp}
      />

      {/* Action Buttons */}
      <div className="flex gap-2">
        {!state.isGameComplete && (
          <Button
            variant="destructive"
            onClick={giveUp}
            className="flex-1 gap-2 h-12 text-base font-semibold"
          >
            <Flag className="w-4 h-4" />
            Give Up
          </Button>
        )}

        {state.isGameComplete && (
          <Button
            onClick={reset}
            className="flex-1 gap-2 h-12 text-base font-semibold"
          >
            <RotateCcw className="w-4 h-4" />
            Play Again
          </Button>
        )}
      </div>

      {/* Game Complete Message */}
      {state.isGameComplete && (
        <div className="text-center p-4 rounded-xl bg-card border font-semibold">
          {state.isGivenUp ? (
            <p className="text-destructive">Game Over!</p>
          ) : progress.correct === 11 ? (
            <p className="text-game-correct">Perfect Score!</p>
          ) : (
            <p className="text-primary">
              You got {progress.correct}/11 correct!
            </p>
          )}
        </div>
      )}

      {/* Wordle Modal */}
      {activePlayer && (
        <WordleModal
          player={activePlayer}
          isOpen={!!state.activePlayerId}
          onClose={closeModal}
          onComplete={(isCorrect) => {
            markPlayerComplete(activePlayer.id, isCorrect);
          }}
        />
      )}
    </div>
  );
};
