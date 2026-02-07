import { useState, useCallback, useMemo } from "react";
import type {
  Match,
  MissingXIState,
  PlayerGuessState,
} from "@/types/missing-xi";
import { normalizeName } from "@/utils/missing-xi";
import { getMatchByIndex, getTotalMatches } from "@/constants/matches";

interface UseMissingXIOptions {
  initialMatchIndex?: number;
}

interface UseMissingXIReturn {
  state: MissingXIState;
  selectPlayer: (playerId: string) => void;
  closeModal: () => void;
  updatePlayerState: (playerId: string, playerState: PlayerGuessState) => void;
  markPlayerComplete: (playerId: string, isCorrect: boolean) => void;
  giveUp: () => void;
  goToNextMatch: () => void;
  goToPrevMatch: () => void;
  reset: () => void;
  progress: { completed: number; correct: number; total: number };
  totalMatches: number;
}

function initializePlayerStates(match: Match): Map<string, PlayerGuessState> {
  const states = new Map<string, PlayerGuessState>();

  for (const player of match.players) {
    states.set(player.id, {
      playerId: player.id,
      targetName: normalizeName(player.name),
      guesses: [],
      currentGuess: "",
      isComplete: false,
      isCorrect: false,
      guessCount: 0,
      maxGuesses: 5,
    });
  }

  return states;
}

export function useMissingXI({
  initialMatchIndex = 0,
}: UseMissingXIOptions = {}): UseMissingXIReturn {
  const [state, setState] = useState<MissingXIState>(() => {
    const match = getMatchByIndex(initialMatchIndex);
    return {
      match,
      matchIndex: initialMatchIndex,
      playerStates: initializePlayerStates(match),
      activePlayerId: null,
      completedCount: 0,
      correctCount: 0,
      isGameComplete: false,
      isGivenUp: false,
    };
  });

  const selectPlayer = useCallback((playerId: string) => {
    setState((prev) => {
      const playerState = prev.playerStates.get(playerId);
      if (playerState?.isComplete || prev.isGivenUp) return prev;
      return { ...prev, activePlayerId: playerId };
    });
  }, []);

  const closeModal = useCallback(() => {
    setState((prev) => ({ ...prev, activePlayerId: null }));
  }, []);

  const updatePlayerState = useCallback(
    (playerId: string, playerState: PlayerGuessState) => {
      setState((prev) => {
        const newPlayerStates = new Map(prev.playerStates);
        newPlayerStates.set(playerId, playerState);
        return { ...prev, playerStates: newPlayerStates };
      });
    },
    [],
  );

  const markPlayerComplete = useCallback(
    (playerId: string, isCorrect: boolean) => {
      setState((prev) => {
        const newPlayerStates = new Map(prev.playerStates);
        const playerState = newPlayerStates.get(playerId);

        if (playerState) {
          newPlayerStates.set(playerId, {
            ...playerState,
            isComplete: true,
            isCorrect,
          });
        }

        const newCompletedCount = prev.completedCount + 1;
        const newCorrectCount = isCorrect
          ? prev.correctCount + 1
          : prev.correctCount;
        const isGameComplete = newCompletedCount >= 11;

        return {
          ...prev,
          playerStates: newPlayerStates,
          activePlayerId: null,
          completedCount: newCompletedCount,
          correctCount: newCorrectCount,
          isGameComplete,
        };
      });
    },
    [],
  );

  const giveUp = useCallback(() => {
    setState((prev) => {
      const newPlayerStates = new Map(prev.playerStates);
      let additionalCompleted = 0;

      for (const [playerId, playerState] of newPlayerStates) {
        if (!playerState.isComplete) {
          newPlayerStates.set(playerId, {
            ...playerState,
            isComplete: true,
            isCorrect: false,
          });
          additionalCompleted++;
        }
      }

      return {
        ...prev,
        playerStates: newPlayerStates,
        activePlayerId: null,
        completedCount: prev.completedCount + additionalCompleted,
        isGameComplete: true,
        isGivenUp: true,
      };
    });
  }, []);

  const goToNextMatch = useCallback(() => {
    setState((prev) => {
      const newIndex = prev.matchIndex + 1;
      const match = getMatchByIndex(newIndex);
      return {
        match,
        matchIndex: newIndex,
        playerStates: initializePlayerStates(match),
        activePlayerId: null,
        completedCount: 0,
        correctCount: 0,
        isGameComplete: false,
        isGivenUp: false,
      };
    });
  }, []);

  const goToPrevMatch = useCallback(() => {
    setState((prev) => {
      const newIndex = prev.matchIndex - 1;
      const match = getMatchByIndex(newIndex);
      return {
        match,
        matchIndex: newIndex,
        playerStates: initializePlayerStates(match),
        activePlayerId: null,
        completedCount: 0,
        correctCount: 0,
        isGameComplete: false,
        isGivenUp: false,
      };
    });
  }, []);

  const reset = useCallback(() => {
    setState((prev) => ({
      ...prev,
      playerStates: initializePlayerStates(prev.match),
      activePlayerId: null,
      completedCount: 0,
      correctCount: 0,
      isGameComplete: false,
      isGivenUp: false,
    }));
  }, []);

  const progress = useMemo(
    () => ({
      completed: state.completedCount,
      correct: state.correctCount,
      total: 11,
    }),
    [state.completedCount, state.correctCount],
  );

  const totalMatches = getTotalMatches();

  return {
    state,
    selectPlayer,
    closeModal,
    updatePlayerState,
    markPlayerComplete,
    giveUp,
    goToNextMatch,
    goToPrevMatch,
    reset,
    progress,
    totalMatches,
  };
}
