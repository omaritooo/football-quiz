import { describe, it, expect } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useWhoAreYa } from "@/hooks/useWhoAreYa";
import type { Player } from "@/types/who-are-ya";

const createPlayer = (overrides: Partial<Player> = {}): Player => ({
  id: "test-player",
  name: "Test Player",
  nationality: "GB",
  position: "FW",
  age: 25,
  image: "/test.png",
  clubs: [
    { clubId: "arsenal", league: "Premier League", from: 2020, to: 2024 },
  ],
  ...overrides,
});

describe("useWhoAreYa", () => {
  describe("initialization", () => {
    it("initializes with correct default state", () => {
      const answer = createPlayer();
      const { result } = renderHook(() => useWhoAreYa({ answer }));

      expect(result.current.state).toEqual({
        answer,
        guesses: [],
        maxGuesses: 6,
        isComplete: false,
        isWon: false,
      });
      expect(result.current.allFeedback).toEqual([]);
    });

    it("accepts custom maxGuesses", () => {
      const answer = createPlayer();
      const { result } = renderHook(() =>
        useWhoAreYa({ answer, maxGuesses: 3 }),
      );

      expect(result.current.state.maxGuesses).toBe(3);
    });
  });

  describe("makeGuess", () => {
    it("adds guess to state and returns feedback", () => {
      const answer = createPlayer({ id: "answer" });
      const guess = createPlayer({ id: "guess", nationality: "AR" });

      const { result } = renderHook(() => useWhoAreYa({ answer }));

      act(() => {
        const guessResult = result.current.makeGuess(guess);

        expect(guessResult.isCorrect).toBe(false);
        expect(guessResult.isGameOver).toBe(false);
        expect(guessResult.feedback).toHaveLength(5);
      });

      expect(result.current.state.guesses).toHaveLength(1);
      expect(result.current.allFeedback).toHaveLength(1);
    });

    it("returns isCorrect true when guess matches answer", () => {
      const answer = createPlayer({ id: "messi" });
      const guess = createPlayer({ id: "messi" });

      const { result } = renderHook(() => useWhoAreYa({ answer }));

      act(() => {
        const guessResult = result.current.makeGuess(guess);

        expect(guessResult.isCorrect).toBe(true);
        expect(guessResult.isGameOver).toBe(true);
      });

      expect(result.current.state.isWon).toBe(true);
      expect(result.current.state.isComplete).toBe(true);
    });

    it("ends game when max guesses reached", () => {
      const answer = createPlayer({ id: "answer" });
      const wrongGuess = createPlayer({ id: "wrong" });

      const { result } = renderHook(() =>
        useWhoAreYa({ answer, maxGuesses: 3 }),
      );

      act(() => {
        result.current.makeGuess(wrongGuess);
      });
      act(() => {
        result.current.makeGuess(wrongGuess);
      });
      act(() => {
        result.current.makeGuess(wrongGuess);
      });

      // Check final state after all guesses
      expect(result.current.state.guesses).toHaveLength(3);
      expect(result.current.state.isComplete).toBe(true);
      expect(result.current.state.isWon).toBe(false);
    });

    it("does not add guesses after game is complete", () => {
      const answer = createPlayer({ id: "messi" });
      const correctGuess = createPlayer({ id: "messi" });
      const anotherGuess = createPlayer({ id: "ronaldo" });

      const { result } = renderHook(() => useWhoAreYa({ answer }));

      act(() => {
        result.current.makeGuess(correctGuess);
      });
      act(() => {
        result.current.makeGuess(anotherGuess);
      });

      expect(result.current.state.guesses).toHaveLength(1);
      expect(result.current.allFeedback).toHaveLength(1);
    });
  });

  describe("reset", () => {
    it("resets state to initial values", () => {
      const answer = createPlayer({ id: "answer" });
      const guess = createPlayer({ id: "guess" });

      const { result } = renderHook(() => useWhoAreYa({ answer }));

      act(() => {
        result.current.makeGuess(guess);
      });

      expect(result.current.state.guesses).toHaveLength(1);

      act(() => {
        result.current.reset();
      });

      expect(result.current.state.guesses).toHaveLength(0);
      expect(result.current.state.isComplete).toBe(false);
      expect(result.current.state.isWon).toBe(false);
      expect(result.current.allFeedback).toHaveLength(0);
    });

    it("accepts a new answer on reset", () => {
      const originalAnswer = createPlayer({ id: "original" });
      const newAnswer = createPlayer({ id: "new" });

      const { result } = renderHook(() =>
        useWhoAreYa({ answer: originalAnswer }),
      );

      expect(result.current.state.answer.id).toBe("original");

      act(() => {
        result.current.reset(newAnswer);
      });

      expect(result.current.state.answer.id).toBe("new");
    });

    it("uses original answer when no new answer provided", () => {
      const answer = createPlayer({ id: "original" });

      const { result } = renderHook(() => useWhoAreYa({ answer }));

      act(() => {
        result.current.reset();
      });

      expect(result.current.state.answer.id).toBe("original");
    });
  });

  describe("feedback accuracy", () => {
    it("generates correct feedback for nationality match", () => {
      const answer = createPlayer({ nationality: "AR" });
      const guess = createPlayer({ id: "guess", nationality: "AR" });

      const { result } = renderHook(() => useWhoAreYa({ answer }));

      act(() => {
        result.current.makeGuess(guess);
      });

      const nationalityFeedback = result.current.allFeedback[0].find(
        (f) => f.label === "Nationality",
      );
      expect(nationalityFeedback?.state).toBe("correct");
    });

    it("generates higher feedback for younger age guess", () => {
      const answer = createPlayer({ age: 30 });
      const guess = createPlayer({ id: "guess", age: 25 });

      const { result } = renderHook(() => useWhoAreYa({ answer }));

      act(() => {
        result.current.makeGuess(guess);
      });

      const ageFeedback = result.current.allFeedback[0].find(
        (f) => f.label === "Age",
      );
      expect(ageFeedback?.state).toBe("higher");
    });

    it("generates lower feedback for older age guess", () => {
      const answer = createPlayer({ age: 25 });
      const guess = createPlayer({ id: "guess", age: 30 });

      const { result } = renderHook(() => useWhoAreYa({ answer }));

      act(() => {
        result.current.makeGuess(guess);
      });

      const ageFeedback = result.current.allFeedback[0].find(
        (f) => f.label === "Age",
      );
      expect(ageFeedback?.state).toBe("lower");
    });

    it("generates partial feedback for shared clubs", () => {
      const answer = createPlayer({
        clubs: [
          { clubId: "arsenal", league: "Premier League", from: 2020, to: 2024 },
          {
            clubId: "liverpool",
            league: "Premier League",
            from: 2015,
            to: 2020,
          },
        ],
      });
      const guess = createPlayer({
        id: "guess",
        clubs: [
          { clubId: "arsenal", league: "Premier League", from: 2018, to: 2022 },
          { clubId: "chelsea", league: "Premier League", from: 2015, to: 2018 },
        ],
      });

      const { result } = renderHook(() => useWhoAreYa({ answer }));

      act(() => {
        result.current.makeGuess(guess);
      });

      const clubsFeedback = result.current.allFeedback[0].find(
        (f) => f.label === "Clubs",
      );
      expect(clubsFeedback?.state).toBe("partial");
    });
  });
});
