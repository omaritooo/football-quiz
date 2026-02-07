import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useMissingXI } from "@/hooks/useMissingXI";
import type { Match, PlayerGuessState } from "@/types/missing-xi";

const createMockMatch = (overrides: Partial<Match> = {}): Match => ({
  id: "test-match",
  homeTeam: "Team A",
  awayTeam: "Team B",
  homeScore: 2,
  awayScore: 1,
  date: "2024-01-01",
  competition: "Test Cup",
  season: "2023/24",
  formation: "4-3-3",
  teamDisplayed: "home",
  players: [
    {
      id: "player1",
      name: "Messi",
      jerseyNumber: 10,
      position: { row: 3, col: 1, totalInRow: 3 },
      positionLabel: "ST",
    },
    {
      id: "player2",
      name: "Ronaldo",
      jerseyNumber: 7,
      position: { row: 3, col: 0, totalInRow: 3 },
      positionLabel: "LW",
    },
    {
      id: "player3",
      name: "Müller",
      jerseyNumber: 25,
      position: { row: 3, col: 2, totalInRow: 3 },
      positionLabel: "RW",
    },
    {
      id: "player4",
      name: "Modric",
      jerseyNumber: 10,
      position: { row: 2, col: 0, totalInRow: 3 },
      positionLabel: "CM",
    },
    {
      id: "player5",
      name: "Kroos",
      jerseyNumber: 8,
      position: { row: 2, col: 1, totalInRow: 3 },
      positionLabel: "CM",
    },
    {
      id: "player6",
      name: "Casemiro",
      jerseyNumber: 14,
      position: { row: 2, col: 2, totalInRow: 3 },
      positionLabel: "CM",
    },
    {
      id: "player7",
      name: "Mendy",
      jerseyNumber: 23,
      position: { row: 1, col: 0, totalInRow: 4 },
      positionLabel: "LB",
    },
    {
      id: "player8",
      name: "Alaba",
      jerseyNumber: 4,
      position: { row: 1, col: 1, totalInRow: 4 },
      positionLabel: "CB",
    },
    {
      id: "player9",
      name: "Militao",
      jerseyNumber: 3,
      position: { row: 1, col: 2, totalInRow: 4 },
      positionLabel: "CB",
    },
    {
      id: "player10",
      name: "Carvajal",
      jerseyNumber: 2,
      position: { row: 1, col: 3, totalInRow: 4 },
      positionLabel: "RB",
    },
    {
      id: "player11",
      name: "Courtois",
      jerseyNumber: 1,
      position: { row: 0, col: 0, totalInRow: 1 },
      positionLabel: "GK",
    },
  ],
  ...overrides,
});

vi.mock("@/constants/matches", () => ({
  getMatchByIndex: vi.fn((index: number) => createMockMatch({ id: `match-${index}` })),
  getTotalMatches: vi.fn(() => 5),
}));

describe("useMissingXI", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("initialization", () => {
    it("initializes with correct default state", () => {
      const { result } = renderHook(() => useMissingXI());

      expect(result.current.state.matchIndex).toBe(0);
      expect(result.current.state.activePlayerId).toBeNull();
      expect(result.current.state.completedCount).toBe(0);
      expect(result.current.state.correctCount).toBe(0);
      expect(result.current.state.isGameComplete).toBe(false);
      expect(result.current.state.isGivenUp).toBe(false);
    });

    it("initializes player states for all 11 players", () => {
      const { result } = renderHook(() => useMissingXI());

      expect(result.current.state.playerStates.size).toBe(11);
    });

    it("initializes each player state correctly", () => {
      const { result } = renderHook(() => useMissingXI());

      const player1State = result.current.state.playerStates.get("player1");
      expect(player1State).toBeDefined();
      expect(player1State?.playerId).toBe("player1");
      expect(player1State?.targetName).toBe("MESSI");
      expect(player1State?.guesses).toEqual([]);
      expect(player1State?.currentGuess).toBe("");
      expect(player1State?.isComplete).toBe(false);
      expect(player1State?.isCorrect).toBe(false);
      expect(player1State?.maxGuesses).toBe(5);
    });

    it("normalizes player names with accents", () => {
      const { result } = renderHook(() => useMissingXI());

      const mullerState = result.current.state.playerStates.get("player3");
      expect(mullerState?.targetName).toBe("MULLER");
    });

    it("accepts custom initial match index", () => {
      const { result } = renderHook(() =>
        useMissingXI({ initialMatchIndex: 2 }),
      );

      expect(result.current.state.matchIndex).toBe(2);
    });

    it("provides progress info", () => {
      const { result } = renderHook(() => useMissingXI());

      expect(result.current.progress).toEqual({
        completed: 0,
        correct: 0,
        total: 11,
      });
    });

    it("provides total matches count", () => {
      const { result } = renderHook(() => useMissingXI());

      expect(result.current.totalMatches).toBe(5);
    });
  });

  describe("selectPlayer", () => {
    it("sets activePlayerId when selecting a player", () => {
      const { result } = renderHook(() => useMissingXI());

      act(() => {
        result.current.selectPlayer("player1");
      });

      expect(result.current.state.activePlayerId).toBe("player1");
    });

    it("does not select completed player", () => {
      const { result } = renderHook(() => useMissingXI());

      // Mark player as complete
      act(() => {
        result.current.markPlayerComplete("player1", true);
      });

      act(() => {
        result.current.selectPlayer("player1");
      });

      expect(result.current.state.activePlayerId).toBeNull();
    });

    it("does not select player when game is given up", () => {
      const { result } = renderHook(() => useMissingXI());

      act(() => {
        result.current.giveUp();
      });

      act(() => {
        result.current.selectPlayer("player1");
      });

      expect(result.current.state.activePlayerId).toBeNull();
    });
  });

  describe("closeModal", () => {
    it("clears activePlayerId", () => {
      const { result } = renderHook(() => useMissingXI());

      act(() => {
        result.current.selectPlayer("player1");
      });
      expect(result.current.state.activePlayerId).toBe("player1");

      act(() => {
        result.current.closeModal();
      });
      expect(result.current.state.activePlayerId).toBeNull();
    });
  });

  describe("updatePlayerState", () => {
    it("updates player state in the map", () => {
      const { result } = renderHook(() => useMissingXI());

      const updatedState: PlayerGuessState = {
        playerId: "player1",
        targetName: "MESSI",
        guesses: [[{ letter: "M", state: "correct" }]],
        currentGuess: "MES",
        isComplete: false,
        isCorrect: false,
        guessCount: 1,
        maxGuesses: 5,
      };

      act(() => {
        result.current.updatePlayerState("player1", updatedState);
      });

      const playerState = result.current.state.playerStates.get("player1");
      expect(playerState?.currentGuess).toBe("MES");
      expect(playerState?.guessCount).toBe(1);
    });
  });

  describe("markPlayerComplete", () => {
    it("marks player as complete with correct answer", () => {
      const { result } = renderHook(() => useMissingXI());

      act(() => {
        result.current.markPlayerComplete("player1", true);
      });

      const playerState = result.current.state.playerStates.get("player1");
      expect(playerState?.isComplete).toBe(true);
      expect(playerState?.isCorrect).toBe(true);
    });

    it("marks player as complete with wrong answer", () => {
      const { result } = renderHook(() => useMissingXI());

      act(() => {
        result.current.markPlayerComplete("player1", false);
      });

      const playerState = result.current.state.playerStates.get("player1");
      expect(playerState?.isComplete).toBe(true);
      expect(playerState?.isCorrect).toBe(false);
    });

    it("increments completed count", () => {
      const { result } = renderHook(() => useMissingXI());

      act(() => {
        result.current.markPlayerComplete("player1", true);
      });

      expect(result.current.state.completedCount).toBe(1);
      expect(result.current.progress.completed).toBe(1);
    });

    it("increments correct count for correct answer", () => {
      const { result } = renderHook(() => useMissingXI());

      act(() => {
        result.current.markPlayerComplete("player1", true);
      });

      expect(result.current.state.correctCount).toBe(1);
      expect(result.current.progress.correct).toBe(1);
    });

    it("does not increment correct count for wrong answer", () => {
      const { result } = renderHook(() => useMissingXI());

      act(() => {
        result.current.markPlayerComplete("player1", false);
      });

      expect(result.current.state.correctCount).toBe(0);
    });

    it("closes modal after marking complete", () => {
      const { result } = renderHook(() => useMissingXI());

      act(() => {
        result.current.selectPlayer("player1");
      });
      expect(result.current.state.activePlayerId).toBe("player1");

      act(() => {
        result.current.markPlayerComplete("player1", true);
      });
      expect(result.current.state.activePlayerId).toBeNull();
    });

    it("marks game complete when all 11 players completed", () => {
      const { result } = renderHook(() => useMissingXI());

      // Complete all 11 players
      for (let i = 1; i <= 11; i++) {
        act(() => {
          result.current.markPlayerComplete(`player${i}`, true);
        });
      }

      expect(result.current.state.isGameComplete).toBe(true);
      expect(result.current.state.completedCount).toBe(11);
    });
  });

  describe("giveUp", () => {
    it("marks all remaining players as complete and failed", () => {
      const { result } = renderHook(() => useMissingXI());

      // Complete one player first
      act(() => {
        result.current.markPlayerComplete("player1", true);
      });

      act(() => {
        result.current.giveUp();
      });

      // Check all players are complete
      for (let i = 1; i <= 11; i++) {
        const playerState = result.current.state.playerStates.get(`player${i}`);
        expect(playerState?.isComplete).toBe(true);
      }

      // Player 1 should still be correct (was completed before give up)
      const player1 = result.current.state.playerStates.get("player1");
      expect(player1?.isCorrect).toBe(true);

      // Others should be incorrect
      const player2 = result.current.state.playerStates.get("player2");
      expect(player2?.isCorrect).toBe(false);
    });

    it("sets isGivenUp flag", () => {
      const { result } = renderHook(() => useMissingXI());

      act(() => {
        result.current.giveUp();
      });

      expect(result.current.state.isGivenUp).toBe(true);
    });

    it("sets isGameComplete flag", () => {
      const { result } = renderHook(() => useMissingXI());

      act(() => {
        result.current.giveUp();
      });

      expect(result.current.state.isGameComplete).toBe(true);
    });

    it("closes modal", () => {
      const { result } = renderHook(() => useMissingXI());

      act(() => {
        result.current.selectPlayer("player1");
      });

      act(() => {
        result.current.giveUp();
      });

      expect(result.current.state.activePlayerId).toBeNull();
    });
  });

  describe("goToNextMatch", () => {
    it("increments match index", () => {
      const { result } = renderHook(() => useMissingXI());

      act(() => {
        result.current.goToNextMatch();
      });

      expect(result.current.state.matchIndex).toBe(1);
    });

    it("resets all game state", () => {
      const { result } = renderHook(() => useMissingXI());

      // Make some progress
      act(() => {
        result.current.markPlayerComplete("player1", true);
        result.current.selectPlayer("player2");
      });

      act(() => {
        result.current.goToNextMatch();
      });

      expect(result.current.state.completedCount).toBe(0);
      expect(result.current.state.correctCount).toBe(0);
      expect(result.current.state.activePlayerId).toBeNull();
      expect(result.current.state.isGameComplete).toBe(false);
      expect(result.current.state.isGivenUp).toBe(false);
    });

    it("reinitializes player states", () => {
      const { result } = renderHook(() => useMissingXI());

      // Complete a player
      act(() => {
        result.current.markPlayerComplete("player1", true);
      });

      act(() => {
        result.current.goToNextMatch();
      });

      // Player states should be fresh
      const player1 = result.current.state.playerStates.get("player1");
      expect(player1?.isComplete).toBe(false);
      expect(player1?.guesses).toEqual([]);
    });
  });

  describe("goToPrevMatch", () => {
    it("decrements match index", () => {
      const { result } = renderHook(() =>
        useMissingXI({ initialMatchIndex: 2 }),
      );

      act(() => {
        result.current.goToPrevMatch();
      });

      expect(result.current.state.matchIndex).toBe(1);
    });

    it("resets all game state", () => {
      const { result } = renderHook(() =>
        useMissingXI({ initialMatchIndex: 2 }),
      );

      act(() => {
        result.current.markPlayerComplete("player1", true);
      });

      act(() => {
        result.current.goToPrevMatch();
      });

      expect(result.current.state.completedCount).toBe(0);
      expect(result.current.state.isGameComplete).toBe(false);
    });
  });

  describe("reset", () => {
    it("resets game state but keeps same match", () => {
      const { result } = renderHook(() => useMissingXI());

      act(() => {
        result.current.markPlayerComplete("player1", true);
        result.current.markPlayerComplete("player2", false);
      });

      const matchBefore = result.current.state.match;

      act(() => {
        result.current.reset();
      });

      expect(result.current.state.match).toBe(matchBefore);
      expect(result.current.state.completedCount).toBe(0);
      expect(result.current.state.correctCount).toBe(0);
      expect(result.current.state.isGameComplete).toBe(false);
      expect(result.current.state.isGivenUp).toBe(false);
    });

    it("reinitializes all player states", () => {
      const { result } = renderHook(() => useMissingXI());

      act(() => {
        result.current.markPlayerComplete("player1", true);
      });

      act(() => {
        result.current.reset();
      });

      const player1 = result.current.state.playerStates.get("player1");
      expect(player1?.isComplete).toBe(false);
      expect(player1?.isCorrect).toBe(false);
      expect(player1?.guesses).toEqual([]);
    });
  });
});
