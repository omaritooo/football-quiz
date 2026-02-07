import { describe, it, expect } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useCareerPath } from "@/hooks/useCareerPath";
import type { Player, ClubHistory } from "@/types/who-are-ya";

const createPlayer = (overrides: Partial<Player> = {}): Player => ({
  id: "test-player",
  name: "Test Player",
  nationality: "GB",
  position: "FW",
  age: 25,
  image: "/test.png",
  clubs: [
    { clubId: "arsenal", league: "Premier League", from: 2020, to: 2024 },
    { clubId: "chelsea", league: "Premier League", from: 2018, to: 2020 },
    { clubId: "liverpool", league: "Premier League", from: 2015, to: 2018 },
  ],
  ...overrides,
});

describe("useCareerPath", () => {
  describe("initialization", () => {
    it("initializes with correct default state", () => {
      const answer = createPlayer();
      const { result } = renderHook(() => useCareerPath(answer));

      expect(result.current.state).toEqual({
        answer,
        revealedCount: 1,
        guesses: [],
        isComplete: false,
        isWon: false,
      });
    });

    it("starts with one revealed club (earliest)", () => {
      const answer = createPlayer();
      const { result } = renderHook(() => useCareerPath(answer));

      expect(result.current.revealedClubs).toHaveLength(1);
      // Should be earliest club (sorted by from year)
      expect(result.current.revealedClubs[0].clubId).toBe("liverpool");
    });

    it("sorts clubs chronologically", () => {
      const answer = createPlayer({
        clubs: [
          { clubId: "club3", league: "L", from: 2022, to: 2024 },
          { clubId: "club1", league: "L", from: 2010, to: 2015 },
          { clubId: "club2", league: "L", from: 2015, to: 2022 },
        ],
      });
      const { result } = renderHook(() => useCareerPath(answer));

      // After revealing all clubs
      act(() => {
        result.current.skip();
        result.current.skip();
      });

      expect(result.current.revealedClubs.map((c) => c.clubId)).toEqual([
        "club1",
        "club2",
        "club3",
      ]);
    });
  });

  describe("makeGuess", () => {
    it("returns correct: true when guess matches answer", () => {
      const answer = createPlayer({ id: "messi" });
      const guess = createPlayer({ id: "messi" });
      const { result } = renderHook(() => useCareerPath(answer));

      let guessResult: { correct: boolean };
      act(() => {
        guessResult = result.current.makeGuess(guess);
      });

      expect(guessResult!.correct).toBe(true);
      expect(result.current.state.isWon).toBe(true);
      expect(result.current.state.isComplete).toBe(true);
    });

    it("returns correct: false when guess is wrong", () => {
      const answer = createPlayer({ id: "messi" });
      const wrongGuess = createPlayer({ id: "ronaldo" });
      const { result } = renderHook(() => useCareerPath(answer));

      let guessResult: { correct: boolean };
      act(() => {
        guessResult = result.current.makeGuess(wrongGuess);
      });

      expect(guessResult!.correct).toBe(false);
      expect(result.current.state.isWon).toBe(false);
      expect(result.current.state.isComplete).toBe(false);
    });

    it("reveals next club on wrong guess", () => {
      const answer = createPlayer();
      const wrongGuess = createPlayer({ id: "wrong" });
      const { result } = renderHook(() => useCareerPath(answer));

      expect(result.current.revealedClubs).toHaveLength(1);

      act(() => {
        result.current.makeGuess(wrongGuess);
      });

      expect(result.current.revealedClubs).toHaveLength(2);
    });

    it("adds guess to guesses array", () => {
      const answer = createPlayer();
      const guess = createPlayer({ id: "guess1" });
      const { result } = renderHook(() => useCareerPath(answer));

      act(() => {
        result.current.makeGuess(guess);
      });

      expect(result.current.state.guesses).toHaveLength(1);
      expect(result.current.state.guesses[0].id).toBe("guess1");
    });

    it("ends game as loss when all clubs revealed and wrong guess", () => {
      const answer = createPlayer({
        clubs: [
          { clubId: "club1", league: "L", from: 2020, to: 2024 },
          { clubId: "club2", league: "L", from: 2015, to: 2020 },
        ],
      });
      const wrongGuess = createPlayer({ id: "wrong" });
      const { result } = renderHook(() => useCareerPath(answer));

      // First wrong guess reveals second club
      act(() => {
        result.current.makeGuess(wrongGuess);
      });
      expect(result.current.state.isComplete).toBe(false);

      // Second wrong guess ends game (all clubs revealed)
      act(() => {
        result.current.makeGuess(wrongGuess);
      });
      expect(result.current.state.isComplete).toBe(true);
      expect(result.current.state.isWon).toBe(false);
    });

    it("does not process guesses after game is complete", () => {
      const answer = createPlayer({ id: "messi" });
      const correctGuess = createPlayer({ id: "messi" });
      const anotherGuess = createPlayer({ id: "ronaldo" });
      const { result } = renderHook(() => useCareerPath(answer));

      act(() => {
        result.current.makeGuess(correctGuess);
      });
      expect(result.current.state.guesses).toHaveLength(1);

      act(() => {
        result.current.makeGuess(anotherGuess);
      });
      expect(result.current.state.guesses).toHaveLength(1);
    });
  });

  describe("skip", () => {
    it("reveals next club without adding guess", () => {
      const answer = createPlayer();
      const { result } = renderHook(() => useCareerPath(answer));

      expect(result.current.revealedClubs).toHaveLength(1);
      expect(result.current.state.guesses).toHaveLength(0);

      act(() => {
        result.current.skip();
      });

      expect(result.current.revealedClubs).toHaveLength(2);
      expect(result.current.state.guesses).toHaveLength(0);
    });

    it("does not exceed total clubs", () => {
      const answer = createPlayer({
        clubs: [
          { clubId: "club1", league: "L", from: 2020, to: 2024 },
          { clubId: "club2", league: "L", from: 2015, to: 2020 },
        ],
      });
      const { result } = renderHook(() => useCareerPath(answer));

      act(() => {
        result.current.skip();
        result.current.skip();
        result.current.skip();
        result.current.skip();
      });

      expect(result.current.revealedClubs).toHaveLength(2);
    });

    it("does not work after game is complete", () => {
      const answer = createPlayer({ id: "messi" });
      const correctGuess = createPlayer({ id: "messi" });
      const { result } = renderHook(() => useCareerPath(answer));

      act(() => {
        result.current.makeGuess(correctGuess);
      });

      const revealedBefore = result.current.revealedClubs.length;

      act(() => {
        result.current.skip();
      });

      expect(result.current.revealedClubs).toHaveLength(revealedBefore);
    });
  });

  describe("revealed clubs", () => {
    it("returns clubs in chronological order", () => {
      const answer = createPlayer({
        clubs: [
          { clubId: "recent", league: "L", from: 2022, to: 2024 },
          { clubId: "oldest", league: "L", from: 2010, to: 2015 },
          { clubId: "middle", league: "L", from: 2015, to: 2022 },
        ],
      });
      const { result } = renderHook(() => useCareerPath(answer));

      // Reveal all clubs
      act(() => {
        result.current.skip();
        result.current.skip();
      });

      const clubs = result.current.revealedClubs.map(
        (c: ClubHistory) => c.clubId,
      );
      expect(clubs).toEqual(["oldest", "middle", "recent"]);
    });
  });
});
